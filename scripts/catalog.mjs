import {readFile, writeFile, access} from 'node:fs/promises';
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

async function local(id, type, folder) {
  const extensions = type === 'art' ? ['webp','png'] : ['png'];
  for (const extension of extensions) {
    const path = 'assets/' + folder + '/' + id + '-' + type + '.' + extension;
    try {
      await access(fileURLToPath(new URL(path, root)));
      return path;
    } catch {}
  }
  return null;
}


for (const [id, entry] of Object.entries(data.English.characters)) {
  const special = extras[id];
  const affinities = special?.[1] ?? [entry.elementText.toLowerCase()];
  if (!affinities.some(element => elements.includes(element))) continue;
  const images = image.characters[id] ?? {};
  const stem = special?.[0] ?? guesses[id];
  const art = [...new Set([await local(id,'art','authorized'), await local(id,'art','characters'), ...overrides[id]?.art ?? [],
    ui(images.filename_gachaSplash ?? (stem && 'UI_Gacha_AvatarImg_' + stem))].filter(Boolean))];
  const icons = [...new Set([await local(id,'icon','authorized'), await local(id,'icon','characters'), ...overrides[id]?.icons ?? [],
    ui(images.filename_icon ?? (stem && 'UI_AvatarIcon_' + stem)), images.hoyowiki_icon, images.mihoyo_icon].filter(Boolean))];
  const ru = data.Russian.characters[id]?.name;
  if (!ru) throw new Error('Missing RU name: ' + id);
  const region = overrides[id]?.region ?? (entry.region?.toLowerCase() || 'unassigned');
  const weapon = entry.weaponText.toLowerCase();
  catalog.push({id, en:entry.name, ru, elements:affinities, region, weapon, release:releases.characters[id], art, icons,
    ...(overrides[id]?.crop ? {crop:overrides[id].crop} : {})});
}

// Announced characters may precede the next upstream dataset release.
// Once upstream includes an ID, the normal record is used with its crop override.
for (const [id, override] of Object.entries(overrides)) {
  if (!override.announced || catalog.some(character => character.id === id)) continue;
  const art = await local(id,'art','characters');
  const icon = await local(id,'icon','characters');
  if (!art || !icon) throw new Error('Missing local resources for announced character: ' + id);
  catalog.push({id, ...override.announced, art:[art], icons:[icon], crop:override.crop});
}

const output = {source:'theBowja/genshin-db', version, characters:catalog};
await writeFile(new URL('assets/catalog.js', root), 'globalThis.GENSHIN_CATALOG = ' + JSON.stringify(output, null, 2) + ';\n');
console.log(catalog.length + ' records; ' + catalog.filter(c=>!c.art.length).length + ' with no art URL');
