// Usage:  node voice.js owl      (reads stories/owl/story.json)
// Needs:  ffmpeg/ffprobe on PATH, Node 18+
// ElevenLabs:  set ELEVENLABS_API_KEY=your_key   and   set VOICE_ID=the_voice_id
// Makes:  audio/<name>/voice.mp3 (full track) and sets each shot's "dur" to match the voice.
// Manual audio: put your own files at audio/<name>/manual/shot_01.mp3, shot_02.mp3 ... (used instead of the API).
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { spawnSync } = require('child_process');

const KEY = process.env.ELEVENLABS_API_KEY, VOICE_ID = process.env.VOICE_ID;
const MODEL = process.env.MODEL || 'eleven_v3';
const API = process.env.ELEVEN_URL || 'https://api.elevenlabs.io';
const PAD = 0.5; // seconds of silence after each line
const TAGS = { sad: '[sad]', angry: '[angry]', surprised: '[surprised]', happy: '[happy]', serious: '[serious]', crying: '[crying]' };

const name = process.argv[2];
const storyFile = name ? path.join('stories', name, 'story.json') : 'story.json';
const outDir = path.join('audio', name || 'main'), manualDir = path.join(outDir, 'manual');
fs.mkdirSync(manualDir, { recursive: true });

const story = JSON.parse(fs.readFileSync(storyFile, 'utf8'));
const textOf = s => (s.bubble && s.bubble.text) || (typeof s.caption === 'string' ? s.caption : (s.caption && s.caption.text)) || '';
// emotion tag: shot.tone if you wrote one, else the speaker's mood (else the first mood in the shot)
function toneOf(s) {
  if (s.tone) return s.tone;
  const cs = s.chars || [], who = s.bubble && s.bubble.who;
  const c = cs.find(c => c.id === who && c.mood) || cs.find(c => c.mood);
  return c ? (TAGS[c.mood] || '') : '';
}
function run(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: 'utf8' });
  if (r.error || r.status !== 0) { console.error(cmd, 'failed:', r.error || r.stderr); process.exit(1); }
  return r.stdout;
}
const duration = f => parseFloat(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]));

async function tts(text, file) {
  const r = await fetch(`${API}/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: MODEL })
  });
  if (!r.ok) { console.error('ElevenLabs error', r.status, await r.text()); process.exit(1); }
  fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
}

(async () => {
  const clips = [];
  for (let i = 0; i < story.shots.length; i++) {
    const s = story.shots[i], text = textOf(s).trim(), n = String(i + 1).padStart(2, '0');
    if (!text) { clips.push(null); continue; }
    const manual = path.join(manualDir, 'shot_' + n + '.mp3');
    if (fs.existsSync(manual)) { clips.push({ f: manual, d: duration(manual) }); continue; }
    if (!KEY || !VOICE_ID) { console.error('Set ELEVENLABS_API_KEY and VOICE_ID (or put files in ' + manualDir + ')'); process.exit(1); }
    const tag = toneOf(s), full = (tag ? tag + ' ' : '') + text;
    const h = crypto.createHash('md5').update(full + VOICE_ID + MODEL).digest('hex').slice(0, 6);
    const f = path.join(outDir, 'shot_' + n + '_' + h + '.mp3');
    if (!fs.existsSync(f)) { console.log('voice', i + 1, '/', story.shots.length, tag); await tts(full, f); }
    clips.push({ f, d: duration(f) });
  }

  fs.copyFileSync(storyFile, storyFile + '.bak');
  // PASS 1: set each shot's dur = exact clip length (no PAD).
  //         This is what the video renderer (shotDur) will use.
  story.shots.forEach((s, i) => {
    if (clips[i]) s.dur = Math.ceil(clips[i].d * 10) / 10;
  });
  // PASS 2: compute audio start times using the same dur values as the video,
  //         so adelay offsets stay perfectly in sync with the rendered frames.
  //         PAD is added only to the accumulator (gap between clips in voice.mp3).
  let t = 0; const starts = [];
  story.shots.forEach((s, i) => {
    starts.push(t);
    const shotDur = s.dur || Math.max(2, textOf(s).length * 0.08 + 1.2);
    t += shotDur + (clips[i] ? PAD : 0); // PAD = silence gap after each voiced shot
  });
  fs.writeFileSync(storyFile, JSON.stringify(story, null, 1));

  const used = clips.map((c, i) => c && { ...c, start: starts[i] }).filter(Boolean);
  const args = ['-y', '-loglevel', 'error'];
  used.forEach(c => args.push('-i', c.f));
  const filt = used.map((c, k) => `[${k}:a]adelay=${Math.round(c.start * 1000)}|${Math.round(c.start * 1000)}[a${k}]`).join(';')
    + ';' + used.map((_, k) => `[a${k}]`).join('') + `amix=inputs=${used.length}:normalize=0[out]`;
  args.push('-filter_complex', filt, '-map', '[out]', '-t', String(t), path.join(outDir, 'voice.mp3'));
  run('ffmpeg', args);
  console.log('Done. ' + path.join(outDir, 'voice.mp3') + ' (' + t.toFixed(1) + 's). Now run: node export.js' + (name ? ' ' + name : ''));
})();
