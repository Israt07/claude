// Usage: node sync_audio.js owl myvoice.mp3     then:  node voice.js owl   then:  node export.js owl
// Splits ONE audio file at the pauses between lines and gives each line to its shot, in order.
// If the number of lines it hears is not equal to the number of shots, it prints what it heard.
// Tune with:  set NOISE=-30dB   set MINSIL=0.4   (higher MINSIL = fewer splits, lower = more splits)
const fs = require('fs'), path = require('path');
const { spawnSync } = require('child_process');
const [name, audio] = process.argv.slice(2);
if (!audio) { console.error('Usage: node sync_audio.js <storyname> <audiofile>'); process.exit(1); }
const NOISE = process.env.NOISE || '-35dB', MINSIL = process.env.MINSIL || '0.35';
const storyFile = name && name !== '-' ? path.join('stories', name, 'story.json') : 'story.json';
const story = JSON.parse(fs.readFileSync(storyFile, 'utf8'));
const textOf = s => (s.bubble && s.bubble.text) || (typeof s.caption === 'string' ? s.caption : (s.caption && s.caption.text)) || '';
const idx = story.shots.map((s, i) => textOf(s).trim() ? i : -1).filter(i => i >= 0);

const r = spawnSync('ffmpeg', ['-hide_banner', '-i', audio, '-af', `silencedetect=noise=${NOISE}:d=${MINSIL}`, '-f', 'null', '-'], { encoding: 'utf8' });
const log = r.stderr;
const total = (() => { const m = log.match(/Duration: (\d+):(\d+):([\d.]+)/); return +m[1] * 3600 + +m[2] * 60 + +m[3]; })();
const sil = []; let st = null;
for (const m of log.matchAll(/silence_(start|end): ([\d.]+)/g)) {
  if (m[1] === 'start') st = +m[2]; else if (st !== null) { sil.push([st, +m[2]]); st = null; }
}
if (st !== null) sil.push([st, total]);
const segs = []; let p = 0;
for (const [a, b] of sil) { if (a - p > 0.15) segs.push([p, a]); p = b; }
if (total - p > 0.15) segs.push([p, total]);

console.log('Heard ' + segs.length + ' lines, story has ' + idx.length + ' lines with text.');
if (segs.length !== idx.length) {
  segs.forEach((s, i) => console.log('  ' + (i + 1) + ': ' + s[0].toFixed(1) + 's - ' + s[1].toFixed(1) + 's'));
  console.log('Numbers differ. Too many heard -> raise MINSIL (e.g. set MINSIL=0.6). Too few -> lower it (set MINSIL=0.25) or set NOISE=-30dB.');
  process.exit(1);
}
const dir = path.join('audio', name && name !== '-' ? name : 'main', 'manual');
fs.mkdirSync(dir, { recursive: true });
segs.forEach((s, k) => {
  const out = path.join(dir, 'shot_' + String(idx[k] + 1).padStart(2, '0') + '.mp3');
  const a = Math.max(0, s[0] - 0.05), b = Math.min(total, s[1] + 0.05);
  const c = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(a), '-to', String(b), '-i', audio, out]);
  if (c.status !== 0) { console.error('cut failed', out); process.exit(1); }
});
console.log('Cut ' + segs.length + ' clips into ' + dir + '. Now run: node voice.js ' + (name || '') + '  then  node export.js ' + (name || ''));
