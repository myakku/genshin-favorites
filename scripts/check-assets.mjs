import vm from 'node:vm';
import {readFile} from 'node:fs/promises';

const scope = {};
vm.runInNewContext(await readFile(new URL('../assets/catalog.js', import.meta.url), 'utf8'), scope);
const roster = scope.GENSHIN_CATALOG.characters;
const origin = 'https://example.github.io';
const jobs = [...new Set(roster.flatMap(c => [...c.art, ...c.icons]).filter(url => url.startsWith('https:')))];
const checks = new Map();

async function worker() {
  while (jobs.length) {
    const url = jobs.pop();
    try {
      const response = await fetch(url, {method:'HEAD', headers:{Origin:origin}, signal:AbortSignal.timeout(9000)});
      const cors = response.headers.get('access-control-allow-origin');
      const image = response.headers.get('content-type')?.startsWith('image/');
      checks.set(url, {status:response.status, ok:response.ok && image, cors:cors === '*' || cors === origin});
    } catch (error) {
      checks.set(url,{ok:false,error:String(error.cause ?? error)});
    }
  }
}

await Promise.all(Array.from({length:12},worker));
const report = roster.map(c => ({
  id:c.id,
  art:c.art.map(url=>({url,...(checks.get(url) ?? {local:true})})),
  icons:c.icons.map(url=>({url,...(checks.get(url) ?? {local:true})}))
}));
console.log(JSON.stringify(report,null,2));
