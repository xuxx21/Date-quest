// Regenerates docs/route-library.csv from the route data the app uses
// (data/catalog.js, data/holiday.js, data/quests.js). Run: npm run routes
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// The data files use extensionless imports (Next.js style); copy them somewhere Node can load them as-is.
const tmp = mkdtempSync(join(tmpdir(), 'dq-routes-'));
for (const f of readdirSync('data').filter(f => f.endsWith('.js'))) {
  const src = readFileSync(join('data', f), 'utf8').replace(/from '\.\/([\w-]+)'/g, "from './$1.js'");
  writeFileSync(join(tmp, f), src);
}
writeFileSync(join(tmp, 'package.json'), '{"type":"module"}');
const c = await import(pathToFileURL(join(tmp, 'catalog.js')));
const q = await import(pathToFileURL(join(tmp, 'quests.js')));

const REAL_BK = ['wburg-winter-village', 'vale-rink', 'greenpointers-market'];
const real = x => (x.region !== 'brooklyn' || REAL_BK.includes(x.id) ? 'Real event' : 'Demo (made up)');
const hour = h => (h == null ? '' : `${Math.floor(h % 24) % 12 || 12}${h % 1 ? ':30' : ''}${h % 24 < 12 ? 'am' : 'pm'}`);
const esc = v => { v = String(v ?? ''); return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
const quests = id => (q.questsFor(id) || []).map((k, i) => `${i + 1}. [${k.kind}] ${k.title}: ${k.prompt}`).join(' | ');

const rows = [['type', 'region', 'id', 'name', 'real_or_demo', 'place', 'dates', 'price', 'ticket_url', 'about_or_reward', 'quest_cards', 'tags', 'hours', 'minutes']];
for (const x of c.CORES)
  rows.push(['Main date', x.region, x.id, x.name, real(x), x.venue, x.season || '', x.price === 0 ? 'FREE' : x.priceNote || `$${x.price}`, x.ticketUrl || '', x.blurb, '', x.tags.join(' '), `${hour(x.open)}-${hour(x.close)}`, x.mins]);
for (const x of c.ADDONS)
  rows.push(['Sidequest', x.region, x.id, x.name, real(x), x.label || '', x.until || '', x.free ? 'FREE' : x.venueCost || (x.ticket != null ? `$${x.ticket}` : ''), x.ticketUrl || '', `Reward: ${x.reward || ''}`, quests(x.id), x.tags.join(' '), '', '']);

writeFileSync('docs/route-library.csv', rows.map(r => r.map(esc).join(',')).join('\n') + '\n');
console.log(`docs/route-library.csv: ${c.CORES.length} main dates + ${c.ADDONS.length} sidequests`);
