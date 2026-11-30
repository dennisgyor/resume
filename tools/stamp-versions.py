#!/usr/bin/env python3
"""Add ?v=<content hash> to asset links in the HTML pages so a normal refresh
always picks up new CSS, JS and PDF files. Safe to run repeatedly."""
import hashlib, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
assets = ["css/site.css", "js/site.js", "js/skills-data.js", "resume.pdf", "img/resume-preview.jpg"]
ver = {a: hashlib.sha1((root / a).read_bytes()).hexdigest()[:8] for a in assets if (root / a).exists()}
for page in ["index.html", "pdf.html"]:
    f = root / page
    s = f.read_text()
    for a, v in ver.items():
        s = re.sub(r'(["\'])' + re.escape(a) + r'(\?v=[0-9a-f]+)?(?=[#"\'])', lambda m: m.group(1) + a + "?v=" + v, s)
    f.write_text(s)
print(" ".join(f"{a}={v}" for a, v in ver.items()))
