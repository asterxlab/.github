import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const git = (...args) => execFileSync('git', ['-C', process.argv[2], ...args], {
  encoding: 'utf8', maxBuffer: 32 * 1024 * 1024
});
const ref = git('rev-parse', 'refs/heads/main').trim();
const times = git('log', '--format=%ct', ref).trim().split('\n').map(Number);
const end = Math.floor(times[0] / 86400);
const days = Array(28).fill(0);
for (const time of times) {
  const index = Math.floor(time / 86400) - end + 27;
  if (index >= 0 && index < days.length) days[index]++;
}
const files = git('ls-tree', '-rz', '--name-only', ref).split('\0').filter(Boolean);
const rust = files.filter(name => name.endsWith('.rs'));
const lines = git('grep', '-I', '-c', '[^[:space:]]', ref, '--', '*.rs')
  .trim().split('\n').reduce((n, row) => n + Number(row.split(':').pop()), 0);
const date = offset => new Date((end + offset) * 86400000).toISOString().slice(0, 10);
const label = (x, y, text, size = 18, color = '#aec7e5', weight = 400) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}">${text}</text>`;
const metrics = [
  ['Commits', times.length], ['Tracked files', files.length],
  ['Rust files', rust.length], ['Rust lines¹', lines]
];
const total = days.reduce((a,b) => a+b, 0);
const peak = Math.max(...days);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 384" width="960" height="384" font-family="Arial, sans-serif">
<title>AXP main · ${total} commits in 28 days through ${date(0)} UTC</title>
<defs><linearGradient id="bg" x2="1" y2="0.4"><stop stop-color="#071630"/><stop offset="1" stop-color="#102e5c"/></linearGradient>
<linearGradient id="bar" x2="0" y2="1"><stop stop-color="#62e3ff"/><stop offset="1" stop-color="#2876ed"/></linearGradient></defs>
<rect width="960" height="384" rx="20" fill="url(#bg)"/>
<circle cx="41" cy="40" r="6" fill="#57deff"/>
${label(60,47,'AXP   /   main',22,'#fff',700)}
${label(683,46,'Latest commit    '+ref.slice(0,7),18,'#8edaff')}
${metrics.map(([name, value],i) => label(36+i*226,109,value.toLocaleString('en-US'),42,'#fff',700)+label(36+i*226,138,name)).join('\n')}
<path d="M36 164H924" stroke="#36537b"/>
${label(36,202,'Daily commits',22,'#fff',700)}
${label(620,202,total+' commits   /   peak '+peak+' per day',18,'#8edaff')}
${days.map((count,i) => {
  const height = Math.max(4, Math.round(102*count/peak));
  return `<rect x="${36+i*32}" y="${326-height}" width="24" height="${height}" rx="4" fill="${count?'url(#bar)':'#39577b'}"><title>${date(i-27)} · ${count} commits</title></rect>`;
}).join('\n')}
${label(36,361,date(-27))}${label(396,361,'28 days · UTC')}${label(818,361,date(0))}
</svg>\n`;
writeFileSync('profile/assets/activity.svg', svg);
