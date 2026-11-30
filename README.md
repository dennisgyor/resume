# resume

Source for https://dennisgyor.github.io/resume/

Plain static HTML, CSS and JavaScript. No build step, no frameworks and no GitHub Actions workflows. GitHub Pages serves `master` as-is.

- `index.html` holds the page content: hero, projects, about, experience and contact.
- `css/site.css` holds the styles. Colours and fonts are CSS variables at the top.
- `js/skills-data.js` holds the Skill Wheels data. Edit a `score` (1 to 10) or a `detail` line there and the wheels update. No other file needs to change.
- `js/site.js` handles the mobile menu, the project filters and the wheel animation.
