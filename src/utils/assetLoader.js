import * as THREE from 'three';

// Concurrency-limited, auto-retrying image loader that prevents HTTP/1.1
// localhost connection resets when many high-res textures load simultaneously.
const MAX_CONCURRENT = 3;
let activeCount = 0;
const queue = [];

function pumpQueue() {
  while (activeCount < MAX_CONCURRENT && queue.length > 0) {
    const job = queue.shift();
    activeCount++;
    job().finally(() => {
      activeCount--;
      pumpQueue();
    });
  }
}

function enqueue(fn, highPriority = false) {
  if (highPriority) queue.unshift(fn);
  else queue.push(fn);
  pumpQueue();
}

function loadImageWithRetry(url, maxRetries = 4) {
  return new Promise((resolve, reject) => {
    let attempt = 0;

    const tryLoad = () => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.decoding = 'async';

      const src = attempt === 0 ? url : `${url}${url.includes('?') ? '&' : '?'}retry=${attempt}_${Date.now()}`;

      img.onload = () => {
        if (img.naturalWidth > 0) resolve(img);
        else handleFail();
      };
      img.onerror = handleFail;
      img.src = src;
    };

    const handleFail = () => {
      attempt++;
      if (attempt <= maxRetries) {
        window.setTimeout(tryLoad, 280 * attempt);
      } else {
        reject(new Error(`Failed to load image after ${maxRetries} retries: ${url}`));
      }
    };

    tryLoad();
  });
}

/**
 * Returns a THREE.Texture immediately and populates it via a concurrency-limited,
 * auto-retrying image queue so textures never stay permanently blank on transient errors.
 */
export function loadResilientTexture(url, { anisotropy = 4, highPriority = false } = {}) {
  const tex = new THREE.Texture();
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;

  enqueue(
    () =>
      loadImageWithRetry(url)
        .then((img) => {
          tex.image = img;
          tex.needsUpdate = true;
        })
        .catch(() => {
          // Final fallback after delay if server was mid-restart
          window.setTimeout(() => {
            loadImageWithRetry(url, 2)
              .then((img) => {
                tex.image = img;
                tex.needsUpdate = true;
              })
              .catch(() => {});
          }, 1500);
        }),
    highPriority
  );

  return tex;
}

/**
 * Global DOM <img> error recovery: automatically retries any image that fails
 * transiently (e.g. localhost proxy hiccup or rebuild) with cache-busting backoff.
 */
export function installImageAutoRecovery() {
  window.addEventListener(
    'error',
    (e) => {
      const target = e.target;
      if (!(target instanceof HTMLImageElement)) return;
      const retries = Number(target.dataset.retryCount || 0);
      if (retries >= 4) return;
      const baseSrc = target.dataset.baseSrc || target.getAttribute('src');
      if (!baseSrc) return;
      target.dataset.baseSrc = baseSrc;
      target.dataset.retryCount = String(retries + 1);
      window.setTimeout(() => {
        const sep = baseSrc.includes('?') ? '&' : '?';
        target.src = `${baseSrc}${sep}r=${retries + 1}_${Date.now()}`;
      }, 320 * (retries + 1));
    },
    true
  );
}
