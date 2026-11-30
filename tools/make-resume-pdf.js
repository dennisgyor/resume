// Regenerates resume.pdf from the site with its print stylesheet.
// Usage: serve the repo root (python3 -m http.server 8765), then
//   NODE_PATH=$(npm root -g) node tools/make-resume-pdf.js [url] [out]
const { chromium } = require('playwright');
const url = process.argv[2] || 'http://localhost:8765/';
const out = process.argv[3] || 'resume.pdf';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => document.querySelectorAll('.job details').forEach(d => { d.open = true; }));
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: out, format: 'Letter', printBackground: true, displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#666;font-family:sans-serif">Dennis W. Gyor · dennisgyor.github.io/resume · <span class="pageNumber"></span> / <span class="totalPages"></span></div>',
    margin: { top: '14mm', bottom: '16mm', left: '14mm', right: '14mm' } });
  await browser.close();
  console.log('wrote', out);
})();
