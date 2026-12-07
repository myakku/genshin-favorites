import {readFile, writeFile, access, mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const [source, version = '5.2.15'] = process.argv.slice(2);
if (!source) throw new Error('Usage: node scripts/catalog.mjs path/to/data.min.json [version]');
const {data, image, version: releases} = JSON.parse(await readFile(source, 'utf8'));
const elements = ['dendro','hydro','geo','electro','cryo','anemo','pyro'];
const root = new URL('../', import.meta.url);
const overrides = JSON.parse(await readFile(new URL('assets/overrides.json', root), 'utf8'));
const cdn = 'https://gi.yatta.moe/assets/UI/';
const ui = (stem) => stem ? cdn + stem + '.png' : null;
const extras = {
  aether: ['PlayerBoy', elements],
  lumine: ['PlayerGirl', elements]
};
const guesses = {mitya:'Mitya', valeriy:'Valeriy'};
const catalog = [];

for (const [id, entry] of Object.entries(data.English.characters)) {
  const special = extras[id];
  const affinities = special?.[1] ?? [entry.elementText.toLowerCase()];
  if (!affinities.some(element => elements.includes(element))) continue;
  const images = image.characters[id] ?? {};
  const stem = special?.[0] ?? guesses[id];
  const local = async (type) => {
    const path = 'assets/authorized/' + id + '-' + type + '.png';
    try { await access(fileURLToPath(new URL(path, root))); return path; }
    catch { return null; }
  };
  const art = [...new Set([await local('art'), ...overrides[id]?.art ?? [],
    ui(images.filename_gachaSplash ?? (stem && 'UI_Gacha_AvatarImg_' + stem))].filter(Boolean))];
  const icons = [...new Set([await local('icon'), ...overrides[id]?.icons ?? [],
    ui(images.filename_icon ?? (stem && 'UI_AvatarIcon_' + stem)), images.hoyowiki_icon, images.mihoyo_icon].filter(Boolean))];
  const ru = data.Russian.characters[id]?.name;
  if (!ru) throw new Error('Missing RU name: ' + id);
  catalog.push({id, en:entry.name, ru, elements:affinities, release:releases.characters[id], art, icons,
    ...(overrides[id]?.crop ? {crop:overrides[id].crop} : {})});
}

const output = {source:'theBowja/genshin-db', version, characters:catalog};
await writeFile(new URL('assets/catalog.js', root), 'globalThis.GENSHIN_CATALOG = ' + JSON.stringify(output, null, 2) + ';\n');
console.log(catalog.length + ' records; ' + catalog.filter(c=>!c.art.length).length + ' with no art URL');

const iconDir = new URL('assets/elements/', root);
await mkdir(iconDir,{recursive:true});
for (const element of elements) {
  const dataUrl = image.elements[element]?.base64;
  if (!dataUrl?.startsWith('data:image/png;base64,')) throw new Error('Missing element icon: ' + element);
  await writeFile(new URL(element + '.png', iconDir),Buffer.from(dataUrl.split(',')[1],'base64'));
}
