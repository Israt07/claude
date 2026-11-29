const { chromium } = require('playwright');
const { spawn } = require('child_process');

const FPS = 15; // animation frames per second in the video
const name = process.argv[2]; // e.g. node export.js owl  ->  stories/owl/story.json -> video_owl.mp4
const url = 'http://localhost:8000/player.html' + (name ? '?story=' + encodeURIComponent(name) : '');
const outFile = name ? 'video_' + name + '.mp4' : 'video.mp4';

(async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  const page = await browser.newPage({ viewport: { width: 720, height: 900 } });
  await page.goto(url);
  await page.addStyleTag({ content: '#bar{display:none!important}#wrap{height:100vh!important}' });
  await page.waitForFunction('window.story && window.story.shots');
  await page.evaluate('fit()');

  // Frames go straight into ffmpeg, so nothing is written to disk except video.mp4
  const ff = spawn('ffmpeg', [
    '-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', outFile
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res) => ff.on('close', res));

  const n = await page.evaluate('story.shots.length');
  let frames = 0;
  for (let i = 0; i < n; i++) {
    const dur = await page.evaluate('shotDur(' + i + ')');
    const count = Math.max(1, Math.round(dur * FPS));
    for (let f = 0; f < count; f++) {
      await page.evaluate('renderFrame(' + i + ',' + (f / FPS) + ')');
      const buf = await page.locator('#wrap').screenshot({ type: 'png' });
      await new Promise((r) => ff.stdin.write(buf, r));
      frames++;
    }
    console.log('shot ' + (i + 1) + '/' + n + ' done');
  }
  ff.stdin.end();
  await done;
  await browser.close();
  // add the voice track if voice.js made one
  const fs = require('fs');
  const voice = 'audio/' + (name || 'main') + '/voice.mp3';
  if (fs.existsSync(voice)) {
    const finalFile = outFile.replace('.mp4', '_voice.mp4');
    await new Promise((res) => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-i', outFile, '-i', voice,
      '-c:v', 'copy', '-c:a', 'aac', '-shortest', finalFile], { stdio: 'inherit' }).on('close', res));
    console.log('Voice added: ' + finalFile);
  }
  console.log('Done. ' + outFile + ' written (' + frames + ' frames, ' + (frames / FPS).toFixed(1) + 's).');
})();
