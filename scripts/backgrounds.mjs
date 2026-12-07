import {mkdir, writeFile} from 'node:fs/promises';

const palettes = {
  dendro: ['#142c07','#497407','#8fbc24','#efffa6'],
  hydro: ['#081847','#103f9e','#149fe7','#d6faff'],
  geo: ['#391b0b','#82500a','#e9a629','#fff0ad'],
  electro: ['#230943','#691e9e','#a34ff2','#f8ddff'],
  cryo: ['#141d50','#3d64a5','#70b8ec','#eafbff'],
  anemo: ['#07353c','#047b84','#28c9bb','#c6fff0'],
  pyro: ['#3b0a15','#a12b26','#ef612d','#ffebac']
};

await mkdir(new URL('../assets/', import.meta.url), {recursive:true});

for (const [element, [dark, mid, light, ink]] of Object.entries(palettes)) {
  const pattern = Array.from({length: 11}, (_, i) =>
    '<circle r="' + (106+i*12) + '" stroke="' + ink + '" stroke-opacity=".14" />').join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="275" height="1080" viewBox="0 0 275 1080">
<defs>
<linearGradient id="base" x2=".8" y2="1"><stop stop-color="${dark}"/><stop offset=".38" stop-color="${mid}"/><stop offset=".70" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
<linearGradient id="ribbon" x2=".7" y2="1"><stop stop-color="${ink}"/><stop offset=".55" stop-color="${light}"/><stop offset="1" stop-color="${mid}"/></linearGradient>
<pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".55" fill="${ink}" opacity=".28"/></pattern>
<path id="star" d="M0-42Q4-8 24 0 4 8 0 42-4 8-24 0-4-8 0-42Z"/>
</defs>
<rect width="275" height="1080" fill="url(#base)"/>
<rect width="275" height="1080" fill="url(#dots)"/>
<path d="M-95 260Q-16 24 204-16L265-76Q39-80-95 260ZM-66 398C12 190 190 238 331 102l8 65C175 321 36 208-66 469ZM-93 706C54 576 236 608 334 321l28 101C255 691 96 650-93 788ZM-74 1017Q51 833 324 715l30-99Q80 731-74 1017Z" fill="url(#ribbon)" stroke="${ink}" stroke-width="4" opacity=".92"/>
<path d="M-40 260Q43 95 208 32M-36 617C95 518 240 637 306 422M-38 1014Q93 829 308 812" fill="none" stroke="${ink}" stroke-width="2" opacity=".75"/>
<g transform="translate(137.5 280)" fill="none">
${pattern}
<circle r="120" stroke="${ink}" stroke-width="3"/><circle r="108" fill="${dark}" fill-opacity=".72" stroke="${ink}" stroke-width="2"/>
<path d="M-99-55C-48-122 52-138 108-65M-101 57C-53 133 54 133 103 63" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>
</g>
<g fill="${ink}" stroke="${light}" stroke-width="2"><use href="#star" transform="translate(137.5 79) scale(.83)"/><use href="#star" transform="translate(227 544) scale(.52)"/><use href="#star" transform="translate(42 668) scale(.38)"/></g>
</svg>`;
  await writeFile(new URL('../assets/' + element + '.svg', import.meta.url), svg);
}
