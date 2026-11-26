const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
    fs.mkdirSync('frames', { recursive: true });
    const browser = await chromium.launch({ channel: 'msedge' });
    const page = await browser.newPage({ viewport: { width: 720, height: 900 } });
    await page.goto('http://localhost:8000/player.html');
    await page.addStyleTag({ content: '#bar{display:none!important}#wrap{height:100vh!important}' });
    await page.waitForFunction('window.story && window.story.shots');
    await page.evaluate('fit()');

    const n = await page.evaluate('story.shots.length');
    let list = '';
    for (let i = 0; i < n; i++) {
        await page.evaluate('renderShot(' + i + ')');
        await page.waitForTimeout(300);
        await page.locator('#wrap').screenshot({ path: 'frames/shot' + i + '.png' });
        const dur = await page.evaluate('duration(story.shots[' + i + ']) / 1000');
        list += "file 'shot" + i + ".png'\nduration " + dur + "\n";
    }
    list += "file 'shot" + (n - 1) + ".png'\n";
    fs.writeFileSync('frames/list.txt', list);

    await browser.close();
    console.log('Frames done:', n, 'shots');
})();