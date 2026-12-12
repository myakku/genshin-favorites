import {readFileSync, writeFileSync, existsSync, mkdtempSync, rmSync, statSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {join, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath, pathToFileURL} from 'node:url';
import '../assets/catalog.js';
import '../assets/outfits.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const browser = process.env.WEBP_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const originals = [...new Set([
  ...GENSHIN_CATALOG.characters.flatMap(character => [...character.art, ...character.icons].filter(path => path.startsWith('assets/'))),
  ...Object.values(GENSHIN_OUTFITS).flat().map(outfit => outfit.path)
])].filter(path => path.endsWith('.png') && !existsSync(resolve(root,path.replace(/\.png$/,'.webp'))));
const quality = 0.95;
const batchSize = 24;
const temporary = mkdtempSync(join(tmpdir(), 'genshin-webp-'));

function convert(batch, offset) {
  const images = batch.map(path => '<img hidden src="' + pathToFileURL(resolve(root,path)).href + '">').join('');
  const html = '<!doctype html><meta charset="utf-8"><body>' + images + `<script>
window.addEventListener('load', () => {
  try {
    for (const [index,image] of [...document.images].entries()) {
      if (!image.naturalWidth || !image.naturalHeight) throw new Error('Image failed: ' + index);
      const canvas=document.createElement('canvas');
      canvas.width=image.naturalWidth;
      canvas.height=image.naturalHeight;
      canvas.getContext('2d').drawImage(image,0,0);
      const encoded=canvas.toDataURL('image/webp',${quality});
      if (!encoded.startsWith('data:image/webp;base64,')) throw new Error('WebP encoder unavailable');
      const out=document.createElement('output');
      out.id='image-'+index;
      out.textContent=encoded.split(',')[1];
      document.body.append(out);
    }
    document.body.dataset.ready='yes';
  } catch (error) { document.body.dataset.error=error.message; }
});</script></body>`;
  const page=join(temporary,'encode-'+offset+'.html');
  writeFileSync(page,html);
  const result=spawnSync(browser,[
    '--headless=new','--disable-gpu','--allow-file-access-from-files','--disable-background-networking',
    '--user-data-dir='+join(temporary,'profile-'+offset),'--virtual-time-budget=15000',
    '--dump-dom',pathToFileURL(page).href
  ],{windowsHide:true,encoding:'utf8',maxBuffer:45_000_000,timeout:120000});
  if (!result.stdout?.includes('data-ready="yes"')) throw new Error('Conversion failed: '+result.stdout?.match(/<body[^>]*>/)?.[0]+' '+(result.error??''));
  for (const [index,path] of batch.entries()) {
    const match=result.stdout.match(new RegExp('<output id="image-'+index+'">([A-Za-z0-9+/=]+)</output>'));
    if (!match) throw new Error('Missing conversion: '+path);
    const bytes=Buffer.from(match[1],'base64');
    if (bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP') throw new Error('Invalid WebP: '+path);
    const target=resolve(root,path.replace(/\.png$/,'.webp'));
    if (existsSync(target)) throw new Error('WebP already exists; inspect it before replacing: '+path);
    writeFileSync(target,bytes);
    console.log(path,statSync(resolve(root,path)).size,bytes.length);
  }
}

try {
  for (let offset=0;offset<originals.length;offset+=batchSize) convert(originals.slice(offset,offset+batchSize),offset);
  console.log('Converted '+originals.length+' PNGs at WebP quality 95. PNG originals retained.');
} finally {
  // Only remove the freshly created temporary work directory.
  rmSync(temporary,{recursive:true,force:true});
}
