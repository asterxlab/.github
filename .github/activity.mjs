import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const git = (...args) => execFileSync('git', ['-C', process.argv[2], ...args], {
  encoding: 'utf8', maxBuffer: 32 * 1024 * 1024
});
const ref = git('rev-parse', process.argv[3] ?? 'refs/heads/main').trim();
const times = git('log', '--format=%ct', ref).trim().split('\n').map(Number);
const end = Math.floor((process.env.AXP_ACTIVITY_DAY
  ? Date.parse(process.env.AXP_ACTIVITY_DAY)
  : Date.now()) / 86400000);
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
function writeReadme(assetCommit) {
  if (!/^[0-9a-f]{40}$/.test(assetCommit)) {
    throw new Error('Expected a full profile asset commit SHA');
  }
  const readmePath = 'profile/README.md';
  const readme = readFileSync(readmePath, 'utf8');
  const activityBlock = /^<!-- axp-activity:start -->\r?\n[\s\S]*?^<!-- axp-activity:end -->/m;
  if (!activityBlock.test(readme)) {
    throw new Error('Missing activity markers in profile README');
  }
  const summaryValues = [total, ...metrics.map(([, value]) => value)]
    .map(value => value.toLocaleString('en-US'));
  const assetBase = `https://raw.githubusercontent.com/asterxlab/.github/${assetCommit}/profile/assets`;
  const commitHistory = 'https://github.com/asterxlab/AXP/commits/main/';
  const chartLink = (file, alt) =>
    `[![${alt}](${assetBase}/${file})](${commitHistory})`;
  const summary = [
    '<!-- axp-activity:start -->',
    '',
    chartLink('calendar.svg', 'AXP commit calendar by day, covering the current week and the previous 52 weeks'),
    '',
    chartLink('activity.svg', 'Daily commits over the past 28 days and repository totals'),
    '',
    '| Snapshot (UTC) | Commits in 28 days | Total commits | Tracked files | Rust files | Rust lines |',
    '| --- | ---: | ---: | ---: | ---: | ---: |',
    `| ${date(0)} | ${summaryValues.join(' | ')} |`,
    '',
    '<!-- axp-activity:end -->'
  ].join('\n');
  writeFileSync(readmePath, readme.replace(activityBlock, summary));
}

const assetCommit = process.env.AXP_ACTIVITY_ASSET_COMMIT;
if (assetCommit) {
  writeReadme(assetCommit);
  process.exit(0);
}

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
${label(36,202,'Daily commits · UTC',22,'#fff',700)}
${label(620,202,total+' commits   /   peak '+peak+' per day',18,'#8edaff')}
${days.map((count,i) => {
  const height = Math.max(4, Math.round(102*count/Math.max(1, peak)));
  return `<rect x="${36+i*32}" y="${326-height}" width="24" height="${height}" rx="4" fill="${count?'url(#bar)':'#39577b'}"><title>${date(i-27)} · ${count} commits</title></rect>`;
}).join('\n')}
${[-27, -21, -14, -7, 0].map(offset => label(Math.min(818, 36 + (offset + 27) * 32), 361, date(offset), 16)).join('')}
</svg>\n`;
writeFileSync('profile/assets/activity.svg', svg);

const weekday = day => new Date(day * 86400000).getUTCDay();
const start = end - weekday(end) - 52 * 7;
const counts = new Map();
for (const time of times) {
  const day = Math.floor(time / 86400);
  if (day >= start && day <= end) counts.set(day, (counts.get(day) ?? 0) + 1);
}
const colors = ['#223044', '#0e583d', '#15804c', '#32ab62', '#71e18b'];
const cells = [];
const months = [];
for (let day = start; day <= end; day++) {
  const column = Math.floor((day - start) / 7);
  const x = 68 + column * 16;
  const stamp = date(day - end);
  if (stamp.endsWith('-01') && column < 52) {
    months.push(label(x, 86, new Date(day * 86400000).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }), 13));
  }
  const count = counts.get(day) ?? 0;
  const level = [1, 3, 6, 10].filter(min => count >= min).length;
  const outline = day === end ? ' stroke="#c8f8dc" stroke-width="1.5"' : '';
  cells.push(`<rect x="${x}" y="${98 + weekday(day) * 16}" width="13" height="13" rx="3" fill="${colors[level]}"${outline}><title>${stamp}: ${count} commits</title></rect>`);
}
const periodTotal = [...counts.values()].reduce((sum, value) => sum + value, 0);
const calendar = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 250" font-family="Arial, sans-serif">
<title>AXP commit calendar through ${date(0)} UTC</title>
<rect width="960" height="250" rx="20" fill="#0c192b"/>
${label(28, 42, 'Commit calendar', 23, '#fff', 700)}
${label(560, 42, periodTotal + ' commits across ' + counts.size + ' active days', 19, '#90e3ab')}
${months.join('')}
${['Mon', 'Wed', 'Fri'].map((name, i) => label(28, 125 + i*32, name, 13)).join('')}
${cells.join('\n')}
${label(28, 232, date(start-end) + '  —  ' + date(0) + ' UTC', 14)}
${['0', '1–2', '3–5', '6–9', '10+'].map((range, i) => `<rect x="${590 + i*66}" y="221" width="13" height="13" rx="3" fill="${colors[i]}"/>` + label(609+i*66, 232, range, 13)).join('')}
</svg>\n`;
writeFileSync('profile/assets/calendar.svg', calendar);
