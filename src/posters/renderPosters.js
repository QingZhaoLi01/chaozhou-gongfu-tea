import { buildBoard1, buildBoard2 } from './boardsLandscape12.js';
import { buildBoard3, buildBoard4 } from './boards34.js';

const stage = document.getElementById('poster-stage');
const params = new URLSearchParams(window.location.search);
const boardParam = params.get('board');

const builders = { '1': buildBoard1, '2': buildBoard2, '3': buildBoard3, '4': buildBoard4 };
if (boardParam && builders[boardParam]) {
  stage.appendChild(builders[boardParam]());
} else {
  Object.values(builders).forEach((fn) => stage.appendChild(fn()));
}
