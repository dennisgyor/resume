// Regenerates resume.pdf as a faithful copy of the site (dark theme, screen styles),
// on one tall page at a 1200px layout width, with every role expanded.
// Usage: serve the repo root (python3 -m http.server 8765), then
//   NODE_PATH=$(npm root -g) node tools/make-resume-pdf.js [url] [out]
const { chromium } = require('playwright');
const url = process.argv[2] || 'http://localhost:8765/';
const out = process.argv[3] || 'resume.pdf';
const W = 1200;
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  // reducedMotion makes site.js draw every wheel at its final value with no animation.
  const ctx = await browser.newContext({ viewport: { width: W, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: 'screen', reducedMotion: 'reduce' });
  await page.addStyleTag({ content: `
    .topbar, .menu-btn, .skip-link, .skills-print, .resume-dl { display: none !important; }
    main { padding-top: 32px; }
    *, *::before, *::after { animation: none !important; transition: none !important; }
    html, body { background: var(--bg, #0b1020) !important; }
    @page { margin: 0; }
  ` });
  await page.evaluate(async () => {
    document.querySelectorAll('details').forEach(d => { d.open = true; });
    // The wheel hint is interactive on the site; in the PDF point to the live site instead.
    const wd = document.getElementById('wdetail');
    if (wd) wd.innerHTML = 'The experience and tools behind each rating are on the live site: <a href="https://dennisgyor.github.io/resume/#skills">dennisgyor.github.io/resume</a>';
    // make sure lazy images are loaded
    document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
    await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
    await document.fonts.ready;
  });
  await page.waitForTimeout(300);
  // preview image for the PDF viewer page on phones (top of the page, as in the PDF)
  await page.screenshot({ path: 'img/resume-preview.jpg', type: 'jpeg', quality: 82, fullPage: true, clip: { x: 0, y: 0, width: W, height: 1500 } });
  const H = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight));
  await page.pdf({ path: out, width: W + 'px', height: H + 'px', printBackground: true,
    margin: { top: 0, bottom: 0, left: 0, right: 0 }, pageRanges: '1' });
  await browser.close();
  console.log('wrote', out, W + 'x' + H);
})();
