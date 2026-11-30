# resume

Source for https://dennisgyor.github.io/resume/

Plain static HTML, CSS and JavaScript. No build step, no frameworks and no GitHub Actions workflows. GitHub Pages serves `master` as-is.

- `index.html` holds the page content: hero, skills, about, experience and contact.
- `pdf.html` is the resume viewer page with the big Download PDF button. The downloaded `resume.pdf` itself has no button in it.
- `css/site.css` holds the styles. Colours and fonts are CSS variables at the top.
- `js/skills-data.js` holds the Skills data. Edit a `score` (1 to 10) or a `detail` line there and the Skills section updates. No other file needs to change.
- `js/site.js` handles the mobile menu and the Skills gauges and their charge-up animation.
- `tools/make-resume-pdf.js` rebuilds `resume.pdf` and `img/resume-preview.jpg` from the site (serve the repo on port 8765 first).
- `tools/stamp-versions.py` adds `?v=<content hash>` to the CSS, JS and PDF links so a normal refresh always gets new files. Run it after any change.
