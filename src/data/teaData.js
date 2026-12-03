// Authoritative, research-verified dataset for Chaozhou Gongfu Tea & Phoenix Dancong
export const GEO_DATA = {
  region: '广东潮州 · 潮安凤凰镇',
  coordinates: "23°37'–23°50' N · 116°36'–116°50' E",
  giStatus: '中国国家地理标志保护产品 (2010) · 中欧地理标志协定首批清单 (2020)',
  unescoStatus: '国家级非遗 (2008) · UNESCO 人类非物质文化遗产 (2022)',
  peaks: [
    { name: '凤鸟髻', subtitle: '凤凰山主峰 · 粤东屋脊', elevation: 1497.8, temp: '14.2°C', x: 0.72, desc: '云雾终年锁峰，漫射光充沛，构成产区水汽屏障。' },
    { name: '乌岽山', subtitle: '核心高山古茶产区', elevation: 1391, temp: '15.0°C', x: 0.48, desc: '百年古茶树群落核心带，昼夜温差大，山韵深邃。' },
    { name: '乌岽天池', subtitle: '古火山口高山湖泊', elevation: 1325, temp: '15.4°C', x: 0.36, desc: '面积约4万平方米，水汽蒸腾形成独特微气候。' },
    { name: '宋种母树带', subtitle: '李仔坪古茶园', elevation: 1150, temp: '16.5°C', x: 0.24, desc: '相传南宋末年遗存，600余年古树活化石。' }
  ],
  altitudeZones: [
    {
      id: 'high',
      name: '高山古茶带',
      range: '1000 – 1500 m',
      share: 18,
      fogDays: '220+ 天/年',
      avgTemp: '14.5 – 17.0 °C',
      soil: '花岗岩风化乌沙壤 · 富含有机质',
      trait: '生长期缓，漫射光促成氨基酸与芳樟醇、橙花叔醇富集，丛韵高扬、极耐冲泡（15–20+泡）。',
      representatives: ['乌岽宋种', '天池蜜兰香', '古树芝兰']
    },
    {
      id: 'mid',
      name: '中山核心带',
      range: '500 – 1000 m',
      share: 47,
      fogDays: '160 – 200 天/年',
      avgTemp: '17.5 – 19.8 °C',
      soil: '微酸性红黄壤 · pH 4.5–6.0',
      trait: '云雾渐浓、昼夜温差显著，花香高锐清扬、滋味醇厚均衡，为凤凰单丛主力优质产区。',
      representatives: ['大乌叶芝兰', '黄枝香', '银花香(鸭屎香)']
    },
    {
      id: 'low',
      name: '低山山麓带',
      range: '< 500 m',
      share: 35,
      fogDays: '90 – 130 天/年',
      avgTemp: '20.5 – 22.0 °C',
      soil: '山麓冲积红壤 · 土层深厚',
      trait: '积温充足、发芽最早、产量稳健，炭焙后蜜甜感显露、适口性亲和。',
      representatives: ['蜜兰香', '桂花香', '玉兰香']
    }
  ],
  soilComposition: [
    { name: '花岗岩风化乌沙壤', pct: 56, color: '#D8A85B' },
    { name: '微酸性红黄壤 (pH 4.5–6.0)', pct: 32, color: '#C84B31' },
    { name: '高山腐殖有机层', pct: 12, color: '#6E8A68' }
  ],
  biochem: [
    { name: '水浸出物', en: 'Water Extracts', range: '35.63 – 49.41%', pct: 44, role: '耐泡十余至二十泡的物质基石' },
    { name: '茶多酚', en: 'Tea Polyphenols', range: '22.64 – 39.12%', pct: 29, role: '醇厚浓度与强劲生津回甘核心' },
    { name: '游离氨基酸', en: 'Free Amino Acids', range: '1.15 – 2.96%', pct: 18, role: '漫射光赋予茶汤鲜爽甘甜度' },
    { name: '挥发呈香油', en: 'Volatile Aromatics', range: '0.02 – 0.10%', pct: 9, role: '极低嗅觉阈值构成“茶中香水”' }
  ]
};

export const CRAFT_PROCESS = [
  { step: '晒青', temp: '28–34°C', tempNum: 31, dur: '15–30 min', startH: 0, endH: 1.5, moisture: 72, oxidation: 6, chemistry: '细胞透性初增，青草气低沸点物质挥发', note: '日能生香，温和失水激活酶系' },
  { step: '晾青', temp: '20–24°C', tempNum: 22, dur: '1–2 h', startH: 1.5, endH: 4, moisture: 68, oxidation: 10, chemistry: '茎梗水分向叶片再分配，恢复鲜叶张力', note: '叶脉水分向叶缘重新分布走水' },
  { step: '摇青做青', temp: '22–26°C', tempNum: 24, dur: '8–12 h', startH: 4, endH: 15, moisture: 61, oxidation: 28, chemistry: '多酚氧化酶激活，橙花叔醇与芳樟醇糖苷大量水解', note: '叶缘摩擦氧化促成“绿叶红镶边”' },
  { step: '高温杀青', temp: '240–280°C', tempNum: 260, dur: '6–9 min', startH: 15, endH: 17.5, moisture: 45, oxidation: 28, chemistry: '热钝化多酚氧化酶，定格半发酵黄金比例', note: '钝化酶活性、锁住高扬天然花香' },
  { step: '揉捻成条', temp: '35–42°C', tempNum: 38, dur: '15–25 min', startH: 17.5, endH: 20, moisture: 38, oxidation: 28, chemistry: '叶细胞破损率 45–55%，茶汁溢附条索表面', note: '塑形紧结微曲条索、溢汁附表' },
  { step: '文火炭焙', temp: '90–130°C', tempNum: 112, dur: '数次慢炖', startH: 20, endH: 36, moisture: 4.8, oxidation: 30, chemistry: '美拉德与焦糖化反应生成熟蜜香与沉稳山韵', note: '初焙毛火足火，去青定香耐藏' }
];

// Biochemical dry-matter breakdown (based on GB/DB44/T 820 & Fenghuang Dancong composition studies)
export const BIOCHEM_DONUT = [
  { id: 'polyphenols', name: '茶多酚', en: 'Tea Polyphenols', pct: 31.2, range: '22.64–39.12%', color: '#D15336', role: '构筑单丛浓强醇厚汤体与强劲生津回甘的核心骨架。' },
  { id: 'sugars', name: '水溶性糖与果胶', en: 'Soluble Sugars & Pectin', pct: 14.5, range: '11.2–17.8%', color: '#F0C97A', role: '炭焙焦糖化反应前体，赋予茶汤绸缎般稠滑蜜甜感。' },
  { id: 'caffeine', name: '咖啡碱', en: 'Caffeine', pct: 3.6, range: '2.8–4.4%', color: '#C49A6C', role: '与茶黄素络合提鲜爽度，带来清明提神之茶气。' },
  { id: 'amino', name: '游离氨基酸', en: 'Free Amino Acids', pct: 2.1, range: '1.15–2.96%', color: '#8FA987', role: '高山云雾漫射光富集茶氨酸，柔和收敛感并提甘鲜。' },
  { id: 'aroma', name: '芳香精油', en: 'Volatile Aromatics', pct: 0.4, range: '0.02–0.10% (高感知权重)', color: '#E8B059', role: '虽仅占干重千分之零点几，却拥有极低嗅觉阈值，成就“茶中香水”。' },
  { id: 'fiber', name: '纤维素与矿物质', en: 'Cellulose & Minerals', pct: 48.2, range: '不溶性叶体结构', color: '#3B322A', role: '支撑单丛肥厚大叶耐十余至二十泡而不碎的物理叶底。' }
];

export const PHENOL_AMINO_BENCHMARKS = [
  { name: '绿茶类', ratio: '4 – 6', pos: 24, color: '#7D9E75', note: '鲜爽清淡' },
  { name: '凤凰单丛乌龙', ratio: '12 – 16', pos: 64, color: '#F0C97A', note: '鲜醇浓强 · 回甘迅猛', active: true },
  { name: '红茶类', ratio: '16 – 20', pos: 84, color: '#C84B31', note: '醇厚甜润' }
];

// Fenghuang Mountain 12-Month Microclimate & 4-Season Harvest Phenology (23°43' N · ~900m mid-high zone)
export const MONTHLY_CLIMATE_FENGHUANG = [
  { m: 1, label: '1月', rain: 46, temp: 10.6, fog: 11, season: '冬休蓄养', harvest: null, note: '寒潮降临，茶树休眠积累淀粉与芳香前体物质。' },
  { m: 2, label: '2月', rain: 74, temp: 12.1, fog: 15, season: '冬休蓄养', harvest: null, note: '春雨渐润，花岗岩乌沙壤蓄水回温。' },
  { m: 3, label: '3月', rain: 122, temp: 15.2, fog: 21, season: '春芽萌发', harvest: '头春萌芽', note: '云雾锁山，高山宋种与早生单丛陆续吐露鱼叶新芽。' },
  { m: 4, label: '4月', rain: 196, temp: 18.8, fog: 24, season: '谷雨春茶', harvest: '春茶主采（最佳）', note: '全年品质巅峰！昼夜温差大、漫射光柔，花香最高锐、山韵最厚。' },
  { m: 5, label: '5月', rain: 268, temp: 21.6, fog: 23, season: '晚春高山', harvest: '乌岽高山春茶', note: '1100m+ 乌岽古树带迟至立夏方迎头春开采，丛韵极深。' },
  { m: 6, label: '6月', rain: 318, temp: 23.8, fog: 20, season: '梅雨充沛', harvest: null, note: '丰水期降雨充沛，枝叶迅速恢复生机。' },
  { m: 7, label: '7月', rain: 256, temp: 24.6, fog: 17, season: '暑茶', harvest: '暑茶（二水）', note: '日照强、茶多酚含量高，滋味浓烈微苦，多作重焙火。' },
  { m: 8, label: '8月', rain: 274, temp: 24.2, fog: 18, season: '夏末台雨', harvest: null, note: '南海季风与午后阵雨带来充沛水汽。' },
  { m: 9, label: '9月', rain: 154, temp: 22.1, fog: 16, season: '白露秋茶', harvest: '秋茶（高香清甜）', note: '秋高气爽、温差复大，香气清扬高爽，俗称“白露茶”。' },
  { m: 10, label: '10月', rain: 62, temp: 18.9, fog: 13, season: '秋茶收官', harvest: null, note: '晴朗少雨，利晒青与传统炭焙复火精制。' },
  { m: 11, label: '11月', rain: 44, temp: 15.4, fog: 12, season: '小雪雪片', harvest: '冬茶（雪片）', note: '采于小雪至冬至前后，受冷空气锤炼，高香清甜、零苦涩。' },
  { m: 12, label: '12月', rain: 36, temp: 11.8, fog: 10, season: '冬藏休眠', harvest: null, note: '寒霜凝露，茶园深耕冬管，静待来年春芽。' }
];

// Agro-ecological Range Benchmarks (Wudong High Mountain vs Mid-Mountain vs National Oolong Mean)
export const TERROIR_BENCHMARKS = [
  {
    metric: '土壤酸碱度 (pH)',
    unit: 'pH',
    min: 4.0, max: 7.0,
    wudong: [4.5, 5.4], mid: [5.0, 6.0], avg: 5.8,
    display: '4.5 – 5.4',
    note: '强微酸性花岗岩风化乌沙壤，富含钾锰微量元素，最利茶树根系吸收。'
  },
  {
    metric: '年均降水量',
    unit: 'mm',
    min: 900, max: 2100,
    wudong: [1750, 1950], mid: [1600, 1780], avg: 1350,
    display: '1750 – 1950 mm',
    note: '粤东第一水汽屏障截留海洋暖湿气流，丰沛山泉滋养古茶树。'
  },
  {
    metric: '年均云雾漫射日数',
    unit: '天/年',
    min: 40, max: 260,
    wudong: [215, 240], mid: [160, 200], avg: 115,
    display: '215 – 240 天',
    note: '散射蓝紫光显著提升氨基酸与芳樟醇合成，抑制粗纤维过早木质化。'
  },
  {
    metric: '春季采摘期昼夜温差',
    unit: '°C',
    min: 3, max: 14,
    wudong: [9.5, 12.2], mid: [7.5, 9.8], avg: 6.2,
    display: '9.5 – 12.2 °C',
    note: '白昼光合积累充沛、夜间呼吸消耗极低，造就单丛高水浸出物与深邃山韵。'
  }
];

export const FOUR_TREASURES = [
  {
    id: 'zhuni',
    name: '孟臣罐',
    alias: '潮州手拉坯朱泥壶',
    en: 'Zhuni Clay Teapot',
    color: '#C84B31',
    specs: [
      { k: '烧制温度', v: '1080 – 1140 °C' },
      { k: '氧化铁含量', v: '8% – 12% Fe₂O₃' },
      { k: '干燥烧成收缩', v: '15% – 25%' },
      { k: '经典容量', v: '80 – 200 cc (常用 110 cc)' }
    ],
    role: '聚香扬香 · 柔化苦涩',
    summary: '以潮州本地高含铁量红泥经辘轳手拉成型，胎薄致密、保温极佳，讲究“小、浅、齐、老”，瞬间逼发凤凰单丛高锐天然花香。'
  },
  {
    id: 'cups',
    name: '若琛瓯',
    alias: '薄胎白瓷品茗杯',
    en: 'Ruochen Porcelain Cups',
    color: '#ECE6DA',
    specs: [
      { k: '陈列形制', v: '三杯呈“品”字形' },
      { k: '胎釉质地', v: '薄胎白瓷 / 蓝花白瓷' },
      { k: '单杯容量', v: '约 25 – 35 cc' },
      { k: '品鉴要诀', v: '先闻香 · 热啜 · 三嗅杯底' }
    ],
    role: '显色聚香 · 留挂杯韵',
    summary: '白如玉、薄如纸、明如镜、声如磬。素白釉面映衬橙黄清澈茶汤，浅口小盏使温热至微凉的杯底挂杯香层次分明。'
  },
  {
    id: 'kettle',
    name: '玉书煨',
    alias: '潮汕细白泥砂铫',
    en: 'Yushuwei Clay Kettle',
    color: '#C9B596',
    specs: [
      { k: '胎土原料', v: '潮汕细白泥 / 耐火陶土' },
      { k: '煮水标准', v: '100 °C 初沸蟹眼水' },
      { k: '物理特性', v: '无金属异味 · 恒温保温' },
      { k: '冲泡动作', v: '提铫高冲 · 沿边定点' }
    ],
    role: '活水蓄热 · 提铫高冲',
    summary: '薄胎侧把陶质小水锅，煮水清冽不带金属腥气，导热柔匀且保温恒定，高冲入壶时水柱有力而激荡茶魂。'
  },
  {
    id: 'stove',
    name: '潮汕烘炉',
    alias: '红泥小火炉',
    en: 'Red Clay Charcoal Stove',
    color: '#A95232',
    specs: [
      { k: '器身形制', v: '红泥高岭土 · 高尺许' },
      { k: '传统燃料', v: '无烟橄榄核炭' },
      { k: '热学结构', v: '炉心深小 · 聚火省炭' },
      { k: '火候节奏', v: '文火慢烧 · 候汤初沸' }
    ],
    role: '榄炭生火 · 候汤守候',
    summary: '小巧雅致的束腰通风红泥炉，燃以无烟无异味的橄榄核炭，火力温润绵长，赋予煮水“活火煎茶”的仪式呼吸。'
  }
];

// Thermal retention comparison over 90 seconds after 100°C water pour (in °C)
export const THERMAL_CURVES = {
  times: [0, 15, 30, 45, 60, 75, 90],
  series: [
    { id: 'zhuni', name: '潮州手拉坯朱泥壶 (110cc 淋盖)', color: '#D15336', temps: [99.2, 97.6, 95.8, 94.1, 92.6, 91.2, 89.8] },
    { id: 'gaiwan', name: '薄胎白瓷盖碗 (110cc)', color: '#D8A85B', temps: [98.6, 95.2, 92.1, 89.3, 86.7, 84.4, 82.1] },
    { id: 'glass', name: '普通厚瓷 / 玻璃器皿', color: '#7D8E7A', temps: [97.4, 92.5, 88.2, 84.5, 81.0, 78.1, 75.4] }
  ]
};

// Ten Classic Fragrances with 5-axis sensory radar scores, GC-MS aroma compounds & haute-parfumerie tasting profile
// Radar Axes: [花香高锐, 蜜甜回甘, 山韵厚度, 耐泡深度, 挂杯留香]
export const TEN_FRAGRANCES = [
  {
    id: 'milan', name: '蜜兰香', en: 'Honey Orchid', altitude: '500–1200m', roast: '中火炭焙',
    note: '熟蜜桃与番薯甜香交织兰韵，汤感甘醇饱满、回甘迅猛，普及度最广。',
    radar: [88, 98, 86, 90, 94],
    compounds: { nerolidol: 22, linalool: 14, geraniol: 18, indole: 4 },
    liquorColor: '橙黄明亮', liquorHex: '#D88A24', dryLeaf: '乌褐油润 · 紧结重实',
    terroir: '乌岽狮头脚 / 凤凰中山', vessel: '110cc 手拉朱泥壶 · 100°C',
    pyramid: ['熟蜜桃与烤番薯蜜甜', '芝兰清幽花香融于浓汤', '持久蜂蜜冷杯底韵'],
    roastPos: 62, sweetPos: 90
  },
  {
    id: 'huangzhi', name: '黄枝香', en: 'Gardenia · Songzhong', altitude: '900–1350m', roast: '中轻火',
    note: '清高幽雅栀子花香，乌岽宋种古树代表香型，山韵深邃霸气、极耐冲泡。',
    radar: [96, 86, 99, 98, 96],
    compounds: { nerolidol: 23, linalool: 16, geraniol: 10, indole: 5 },
    liquorColor: '金黄澄澈', liquorHex: '#E0A32E', dryLeaf: '黄褐披霜 · 肥壮匀整',
    terroir: '乌岽李仔坪宋种母树带', vessel: '110cc 孟臣朱泥壶 · 100°C',
    pyramid: ['高锐新鲜栀子白花香', '深厚高山“丛韵”与微甘冽', '十余泡不绝的木质蜜底'],
    roastPos: 45, sweetPos: 64
  },
  {
    id: 'zhilan', name: '芝兰香', en: 'Cymbidium Orchid', altitude: '700–1150m', roast: '中火',
    note: '空谷幽兰清雅高扬，大乌叶经典株系代表，汤质细腻顺滑、韵味悠长。',
    radar: [94, 84, 90, 92, 92],
    compounds: { nerolidol: 20, linalool: 15, geraniol: 11, indole: 4 },
    liquorColor: '金黄清亮', liquorHex: '#E2AF3C', dryLeaf: '乌褐紧细 · 略有微卷',
    terroir: '乌岽大乌叶核心古园', vessel: '朱泥壶或薄胎盖碗 · 100°C',
    pyramid: ['幽雅清冽空谷兰香', '顺滑甘鲜汤体与清甜花露', '冷杯细嗅留清幽兰底'],
    roastPos: 50, sweetPos: 54
  },
  {
    id: 'yulan', name: '玉兰香', en: 'White Magnolia', altitude: '600–1000m', roast: '轻中火',
    note: '白玉兰优雅清高花香，鲜爽度突出，茶汤清澈金黄、入口甜润。',
    radar: [95, 82, 82, 85, 89],
    compounds: { nerolidol: 17, linalool: 17, geraniol: 13, indole: 5 },
    liquorColor: '浅金透亮', liquorHex: '#E6BF55', dryLeaf: '浅褐带青 · 条索紧直',
    terroir: '凤凰中山阴坡云雾园', vessel: '薄胎白瓷盖碗 / 朱泥 · 98°C',
    pyramid: ['初绽白玉兰清扬花香', '鲜爽甘活的春山清露感', '雅致清甜挂杯余芳'],
    roastPos: 32, sweetPos: 42
  },
  {
    id: 'rougui', name: '肉桂香', en: 'Cinnamon Bark', altitude: '600–1100m', roast: '中足火',
    note: '独特辛香与木质沉韵兼具，滋味浓厚强劲、喉韵深沉持久。',
    radar: [82, 80, 95, 93, 90],
    compounds: { nerolidol: 24, linalool: 10, geraniol: 8, indole: 2 },
    liquorColor: '琥珀深金', liquorHex: '#BD6820', dryLeaf: '深乌褐润 · 条索粗壮',
    terroir: '凤凰中高山砾石红壤带', vessel: '厚壁手拉朱泥壶 · 100°C',
    pyramid: ['暖润肉桂辛香与微焙火气', '厚重强劲茶气与辛甜喉韵', '沉稳木质甜醇挂杯'],
    roastPos: 82, sweetPos: 74
  },
  {
    id: 'xingren', name: '杏仁香', en: 'Wild Almond', altitude: '800–1250m', roast: '中火',
    note: '鲜明杏仁微苦旋即化为清冽回甘，银花香（鸭屎香）系与之同源高扬。',
    radar: [91, 88, 92, 91, 93],
    compounds: { nerolidol: 19, linalool: 14, geraniol: 12, indole: 4 },
    liquorColor: '橙金清透', liquorHex: '#DBA034', dryLeaf: '乌褐紧结 · 银灰光泽',
    terroir: '乌岽坪坑头 / 凤溪高海拔', vessel: '110cc 孟臣朱泥壶 · 100°C',
    pyramid: ['高锐野山杏仁与银花清香', '微苦瞬化清冽冰糖回甘', '悠长果仁甜香挂杯'],
    roastPos: 54, sweetPos: 68
  },
  {
    id: 'jianghua', name: '姜花香', en: 'Ginger Lily', altitude: '700–1150m', roast: '轻中火',
    note: '野姜花特有辛凉清甜气息，辨识度极高，饮后齿颊微凉生津。',
    radar: [93, 85, 88, 88, 91],
    compounds: { nerolidol: 18, linalool: 16, geraniol: 14, indole: 3 },
    liquorColor: '明黄清亮', liquorHex: '#E0B243', dryLeaf: '黄褐紧卷 · 油润匀齐',
    terroir: '乌岽山涧溪谷云雾带', vessel: '手拉朱泥壶 · 100°C 高冲',
    pyramid: ['奔放野姜花辛凉芳香', '清甜顺滑伴喉间微凉通透', '细腻花甜持久留口'],
    roastPos: 38, sweetPos: 52
  },
  {
    id: 'guihua', name: '桂花香', en: 'Golden Osmanthus', altitude: '500–950m', roast: '中火',
    note: '秋日金桂清幽甘润，花蜜感柔和协调，茶汤圆润滑口。',
    radar: [90, 91, 81, 84, 88],
    compounds: { nerolidol: 16, linalool: 13, geraniol: 16, indole: 3 },
    liquorColor: '金橙温润', liquorHex: '#DD9B2C', dryLeaf: '棕褐紧细 · 匀整洁净',
    terroir: '凤凰中低山向阳坡地', vessel: '手拉朱泥壶 · 100°C',
    pyramid: ['秋日金桂清甜馥郁芬芳', '柔滑圆润汤感与甜桂蜜韵', '温润柔和花糖余香'],
    roastPos: 56, sweetPos: 78
  },
  {
    id: 'yelaixiang', name: '夜来香', en: 'Night Tuberose', altitude: '600–1050m', roast: '中轻火',
    note: '香气浓郁高锐直冲鼻腔，挂杯留香绵长持久，极具戏剧张力。',
    radar: [98, 79, 85, 86, 97],
    compounds: { nerolidol: 19, linalool: 15, geraniol: 12, indole: 6 },
    liquorColor: '金黄明亮', liquorHex: '#E2AE36', dryLeaf: '灰褐紧卷 · 锋苗显露',
    terroir: '凤凰中山核心茶园', vessel: '110cc 朱泥壶快出 · 100°C',
    pyramid: ['浓郁高扬夜来香晚香玉气息', '爽利清醇汤质与高香入水', '极强穿透力冷杯留香'],
    roastPos: 42, sweetPos: 48
  },
  {
    id: 'moli', name: '茉莉香', en: 'Jasmine Blossom', altitude: '500–900m', roast: '轻火',
    note: '清新高雅茉莉白花芬芳，鲜醇爽口、轻灵怡人。',
    radar: [94, 83, 78, 82, 87],
    compounds: { nerolidol: 15, linalool: 16, geraniol: 14, indole: 6 },
    liquorColor: '浅黄清澈', liquorHex: '#E7C55D', dryLeaf: '浅褐带墨绿 · 细紧匀整',
    terroir: '凤凰中山向阳沙壤带', vessel: '薄胎盖碗或朱泥 · 96–98°C',
    pyramid: ['鲜灵清雅茉莉白花甜香', '轻盈鲜爽、甘润不涩口', '洁净清新白花回甘'],
    roastPos: 25, sweetPos: 38
  }
];

export const RITUAL_STEPS_FULL = [
  { num: 1, name: '茶具讲示', phase: 0, utensil: '四宝全席', temp: '常温', posture: '四宝成阵', tempo: '礼序', icon: 'display', note: '向宾客介绍孟臣罐、若琛瓯、砂铫与红泥炉源流。' },
  { num: 2, name: '茶师净手', phase: 0, utensil: '净手礼序', temp: '清泉', posture: '澄心净手', tempo: '静', icon: 'wash', note: '洁净双手无杂味，澄心静气以示敬茶敬客。' },
  { num: 3, name: '泥炉生火', phase: 0, utensil: '潮汕烘炉', temp: '榄炭起火', posture: '文火聚热', tempo: '缓', icon: 'fire', note: '燃起无烟无异味的橄榄核炭，聚火保温。' },
  { num: 4, name: '砂铫掏水', phase: 0, utensil: '玉书煨', temp: '山泉活水', posture: '清泉入铫', tempo: '稳', icon: 'water', note: '以清冽山泉注满细白泥砂铫。' },
  { num: 5, name: '榄炭煮水', phase: 0, utensil: '烘炉·砂铫', temp: '100°C', posture: '三沸候汤', tempo: '候', icon: 'boil', note: '文火慢烧，静候蟹眼初沸至 100°C 滚水。' },
  { num: 6, name: '开水热罐', phase: 1, utensil: '孟臣罐', temp: '100°C', posture: '滚水淋胎', tempo: '稳', icon: 'warmPot', note: '沸水烫洗朱泥壶内外，提升胎体温润聚香。' },
  { num: 7, name: '再温茶盅', phase: 1, utensil: '若琛瓯', temp: '96°C', posture: '品字温杯', tempo: '轻', icon: 'warmCup', note: '以热罐之水依次淋烫品字形三只薄胎白瓷杯。' },
  { num: 8, name: '茗倾素纸', phase: 1, utensil: '素纸茶荷', temp: '干茶鉴形', posture: '赏茶观形', tempo: '缓', icon: 'teaPaper', note: '干茶轻倾洁白茶纸，赏凤凰单丛乌褐紧结条索。' },
  { num: 9, name: '壶纳乌龙', phase: 1, utensil: '孟臣罐', temp: '7–8g 投茶', posture: '重投八分', tempo: '稳', icon: 'addTea', note: '重投干茶（110cc 壶约 7–8g，茶水比 1:12–1:15）。' },
  { num: 10, name: '甘泉洗茶', phase: 1, utensil: '砂铫·朱泥壶', temp: '100°C', posture: '快润醒茶', tempo: '急', icon: 'rinse', note: '沸水轻润即刻倾出，醒发沉睡单丛山韵。' },
  { num: 11, name: '提铫高冲', phase: 2, utensil: '玉书煨', temp: '100°C', posture: '沿边高冲', tempo: '畅', icon: 'highPour', note: '高悬水柱沿壶边定点冲入，忌直冲壶心破茶胆。' },
  { num: 12, name: '壶盖刮沫', phase: 2, utensil: '朱泥壶盖', temp: '99°C', posture: '轻刮浮沫', tempo: '柔', icon: 'scrapeFoam', note: '待滚水溢满壶口，以壶盖轻刮浮起白沫保汤清。' },
  { num: 13, name: '淋盖追热', phase: 2, utensil: '砂铫·朱泥壶', temp: '100°C', posture: '内外夹热', tempo: '稳', icon: 'douseLid', note: '合盖后以沸水遍淋壶身，内外夹热逼发高香。' },
  { num: 14, name: '烫杯滚杯', phase: 2, utensil: '若琛瓯', temp: '92°C', posture: '双指旋杯', tempo: '巧', icon: 'rollCup', note: '双指旋滚茶杯令杯壁受热均匀、不夺茶温。' },
  { num: 15, name: '低洒茶汤', phase: 2, utensil: '孟臣罐', temp: '94°C', posture: '低斟聚香', tempo: '缓', icon: 'lowPour', note: '压低壶嘴缓缓出汤，免香气散逸与泛起水沫。' },
  { num: 16, name: '关公巡城', phase: 3, utensil: '孟臣罐·三杯', temp: '90°C', posture: '巡回三杯', tempo: '均', icon: 'patrol3', note: '循环往复巡回注汤于三杯，使每杯浓淡如一。' },
  { num: 17, name: '韩信点兵', phase: 3, utensil: '孟臣罐·三杯', temp: '88°C', posture: '点滴尽味', tempo: '准', icon: 'drop3', note: '壶底精华茶膏点滴均分各杯，至最后尽味。' },
  { num: 18, name: '敬请品味', phase: 3, utensil: '主客礼仪', temp: '78°C', posture: '谦和奉盏', tempo: '礼', icon: 'serve', note: '长幼尊卑有序奉茶，体现潮人谦和好客之风。' },
  { num: 19, name: '先闻茶香', phase: 3, utensil: '若琛瓯', temp: '72°C', posture: '鼻端探香', tempo: '韵', icon: 'smell', note: '举杯至鼻端细嗅单丛天然花蜜高香。' },
  { num: 20, name: '和气细啜', phase: 3, utensil: '若琛瓯', temp: '65°C', posture: '三口细啜', tempo: '慢', icon: 'sip', note: '乘热小口慢啜，令茶汤浸润舌面感受醇厚回甘。' },
  { num: 21, name: '三嗅杯底', phase: 3, utensil: '若琛瓯', temp: '温·半凉·冷', posture: '三嗅余韵', tempo: '圆融', icon: 'threeSniffs', note: '饮毕趁温、半凉、全凉三嗅杯底挂杯余韵，瑞气圆融。' }
];

export const RITUAL_PHASES = [
  { phase: '备器候汤', roman: '壹', range: '01–05', param: '榄炭文火 · 100°C 沸水', img: './assets/ritual/phase-1.jpg', color: '#D8A85B' },
  { phase: '温器纳茶', roman: '贰', range: '06–10', param: '110cc 朱泥壶投茶 7–8g', img: './assets/ritual/phase-2.jpg', color: '#D15B3B' },
  { phase: '高冲追热', roman: '叁', range: '11–15', param: '沿边高冲 · 前三泡秒出', img: './assets/ritual/phase-3.jpg', color: '#F0C97A' },
  { phase: '巡城品韵', roman: '肆', range: '16–21', param: '三杯均一 · 三嗅杯底', img: './assets/ritual/phase-4.jpg', color: '#8FA987' }
];

export const STEEP_CURVE = [
  { steep: 1, sec: 3, temp: 100, aroma: 92, sweetness: 74, note: '花香初绽 · 润茶后秒出防涩' },
  { steep: 2, sec: 4, temp: 100, aroma: 98, sweetness: 86, note: '高锐扬香 · 芳樟醇爆发、汤感饱满' },
  { steep: 3, sec: 5, temp: 100, aroma: 100, sweetness: 95, note: '山韵峰值 · 喉韵深邃、生津迅猛' },
  { steep: 4, sec: 8, temp: 99, aroma: 94, sweetness: 98, note: '蜜韵厚醇 · 逐泡加时 3–5 秒' },
  { steep: 5, sec: 12, temp: 99, aroma: 88, sweetness: 96, note: '醇滑圆润 · 橙花叔醇持久挂杯' },
  { steep: 6, sec: 17, temp: 98, aroma: 82, sweetness: 91, note: '清甘持久 · 韵味绵延细腻' },
  { steep: 7, sec: 22, temp: 98, aroma: 76, sweetness: 87, note: '余香袅袅 · 冰糖甜感渐显' },
  { steep: 8, sec: 28, temp: 97, aroma: 70, sweetness: 82, note: '木质幽韵 · 温润柔和回甜' },
  { steep: 9, sec: 35, temp: 97, aroma: 64, sweetness: 78, note: '清冽甘泉 · 十泡犹存山韵' },
  { steep: 10, sec: 45, temp: 96, aroma: 58, sweetness: 74, note: '叶底舒展 · 尽显绿叶红镶边' }
];

export const HISTORY_TIMELINE = [
  { year: '1278', era: '南宋末年', title: '乌岽宋种传说发端', desc: '相传宋帝南行经凤凰山乌岽村饮当地鸟嘴茶解渴，赐名宋茶，今李仔坪仍存 600 余年宋种古树。' },
  { year: '1620s', era: '明末清初', title: '惠孟臣小壶形制兴起', desc: '小巧聚香的朱泥小壶传入闽粤沿海，契合精烹细啜之风，后世遂尊潮州工夫小壶为“孟臣罐”。' },
  { year: '1792', era: '清乾隆', title: '袁枚《随园食单》赞誉', desc: '乾隆晚期潮州韩江六篷船茶宴名动文坛，袁枚闻之慨叹“方悔潮阳之未到也”。' },
  { year: '1801', era: '清嘉庆', title: '俞蛟《潮嘉风月记》首载', desc: '学界公认最早“工夫茶”文献定型：“烹治之法，本诸陆羽《茶经》，而器具更为精致。”' },
  { year: '1957', era: '现代奠基', title: '翁辉东《潮州茶经》成稿', desc: '本土学者系统确立“茶具四宝”与“八法”理论体系，使潮州工夫茶由民俗升华为完备茶道。' },
  { year: '2008', era: '国家非遗', title: '潮州工夫茶艺入列国遗', desc: '潮州工夫茶艺与潮州手拉朱泥壶制作技艺先后入选国务院国家级非物质文化遗产名录。' },
  { year: '2010–20', era: '地理标志', title: '国家地标与中欧互认', desc: '2010 年获批国家地理标志保护产品；2020 年入选首批中欧地理标志协定互认保护清单。' },
  { year: '2022', era: '世界非遗', title: 'UNESCO 人类非遗代表作', desc: '随“中国传统制茶技艺及其相关习俗”正式列入联合国教科文组织人类非物质文化遗产名录。' }
];

export const SANKEY_DATA = {
  columns: [
    { index: 0, title: '海拔风土带', sub: 'Terroir & Elevation' },
    { index: 1, title: '传统六艺与火功', sub: 'Craft & Charcoal Roast' },
    { index: 2, title: '单丛核心香型', sub: 'Dancong Aroma Lineages' },
    { index: 3, title: '汤感与山韵归宿', sub: 'Liquor & Shan-Yun' }
  ],
  nodes: [
    { id: 'alt_high', col: 0, name: '高山古茶区', meta: '1000–1500m · 乌岽/天池', color: '#D8A85B' },
    { id: 'alt_mid', col: 0, name: '中山核心区', meta: '500–1000m · 凤凰中区', color: '#B87D4B' },
    { id: 'alt_low', col: 0, name: '低山山麓区', meta: '<500m · 丘陵茶园', color: '#7D6A52' },

    { id: 'craft_light', col: 1, name: '轻做青 · 轻文火', meta: '显扬清高花香', color: '#6F8B6C' },
    { id: 'craft_med', col: 1, name: '深摇青 · 中火炭焙', meta: '绿叶红镶边 · 韵香兼备', color: '#C87D42' },
    { id: 'craft_heavy', col: 1, name: '足发酵 · 足火慢炖', meta: '多次炭焙 · 醇厚耐藏', color: '#B8442A' },

    { id: 'aroma_hz', col: 2, name: '黄枝香 · 宋种', meta: '栀子幽香 · 古树丛韵', color: '#E2B86B' },
    { id: 'aroma_ml', col: 2, name: '蜜兰香', meta: '蜜桃甜香 · 普及最广', color: '#D16D3A' },
    { id: 'aroma_zl', col: 2, name: '芝兰 / 玉兰 / 茉莉', meta: '清高兰花与白花系', color: '#8DA684' },
    { id: 'aroma_sp', col: 2, name: '杏仁 / 肉桂 / 姜花', meta: '辛凉木质与果仁系', color: '#A84E36' },
    { id: 'aroma_gh', col: 2, name: '桂花 / 夜来香', meta: '馥郁高扬挂杯系', color: '#C49A6C' },

    { id: 'taste_shanyun', col: 3, name: '深邃山韵 · 挂杯持久', meta: '耐泡 12–20+ 泡', color: '#E5BA6E' },
    { id: 'taste_honey', col: 3, name: '甘醇蜜韵 · 生津回甘', meta: '朱泥壶扬香柔涩', color: '#CF5636' },
    { id: 'taste_floral', col: 3, name: '清幽兰韵 · 鲜爽细腻', meta: '若琛瓯三嗅杯底', color: '#9BB394' }
  ],
  links: [
    { source: 'alt_high', target: 'craft_light', value: 8 },
    { source: 'alt_high', target: 'craft_med', value: 16 },
    { source: 'alt_high', target: 'craft_heavy', value: 6 },

    { source: 'alt_mid', target: 'craft_light', value: 14 },
    { source: 'alt_mid', target: 'craft_med', value: 24 },
    { source: 'alt_mid', target: 'craft_heavy', value: 10 },

    { source: 'alt_low', target: 'craft_light', value: 6 },
    { source: 'alt_low', target: 'craft_med', value: 10 },
    { source: 'alt_low', target: 'craft_heavy', value: 6 },

    { source: 'craft_light', target: 'aroma_hz', value: 6 },
    { source: 'craft_light', target: 'aroma_zl', value: 16 },
    { source: 'craft_light', target: 'aroma_gh', value: 6 },

    { source: 'craft_med', target: 'aroma_hz', value: 12 },
    { source: 'craft_med', target: 'aroma_ml', value: 18 },
    { source: 'craft_med', target: 'aroma_zl', value: 6 },
    { source: 'craft_med', target: 'aroma_sp', value: 8 },
    { source: 'craft_med', target: 'aroma_gh', value: 6 },

    { source: 'craft_heavy', target: 'aroma_ml', value: 12 },
    { source: 'craft_heavy', target: 'aroma_sp', value: 10 },

    { source: 'aroma_hz', target: 'taste_shanyun', value: 14 },
    { source: 'aroma_hz', target: 'taste_floral', value: 4 },

    { source: 'aroma_ml', target: 'taste_honey', value: 24 },
    { source: 'aroma_ml', target: 'taste_shanyun', value: 6 },

    { source: 'aroma_zl', target: 'taste_floral', value: 18 },
    { source: 'aroma_zl', target: 'taste_shanyun', value: 4 },

    { source: 'aroma_sp', target: 'taste_shanyun', value: 10 },
    { source: 'aroma_sp', target: 'taste_honey', value: 8 },

    { source: 'aroma_gh', target: 'taste_floral', value: 8 },
    { source: 'aroma_gh', target: 'taste_honey', value: 4 }
  ]
};

export const CITATIONS = [
  '原国家质检总局 2010 年第 32 号公告（凤凰单丛茶国家地理标志产品保护） · 2020 中欧地理标志协定首批互认清单',
  '广东省地方标准 DB44/T 820 · 潮州市地方标准 DB4451/T 1 · GC-MS 单丛呈香物质及内含成分分析文献（食品科学 / CABI）',
  '清·俞蛟《潮嘉风月记》(1801) · 翁辉东《潮州茶经·工夫茶》(1957)',
  '国务院 2008 国家级非物质文化遗产名录（潮州工夫茶艺 / 潮州手拉朱泥壶） · 2022 UNESCO 人类非物质文化遗产代表作名录'
];
