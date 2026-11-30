/*
 * SKILL WHEELS DATA
 * One wheel per director-level skill area. Edit a score (1 to 10), the detail line,
 * or the tools chips here and the page updates. No other file needs to change.
 * hue picks the ring colour (see --hue-* in css/site.css).
 */
window.SKILL_WHEELS = [
  { name: "Engineering Leadership", score: 7, hue: "amber",
    detail: "Led operations and engineering at Texas HHSC and Cerity, built the Quality Engineering program at American Homes 4 Rent, and runs a virtual company of AI agents at Acoustica.",
    tools: ["Org design", "Engineering KPIs", "Hiring", "Offshore teams", "Vendor management", "Mentoring", "Blameless culture"] },
  { name: "Project & Product Management", score: 9, hue: "coral",
    detail: "Large cross-functional programs for the State of Texas, with procurement, budgets and executive briefings, plus product ownership of Acoustica.io.",
    tools: ["Agile / Scrum", "Kanban", "Jira", "Confluence", "SharePoint", "Power Apps", "Procurement & budgets", "Release management", "MS Project"] },
  { name: "Technology Consulting", score: 8, hue: "cyan",
    detail: "Process, standards and support models for government and private teams, including an ITIL-based IT support overhaul and legislative IT impact analysis.",
    tools: ["Process design", "ITIL", "Architecture review", "Vendor & contract management", "Legislative IT impact analysis", "Proofs of concept"] },
  { name: "Quality Engineering & Test Strategy", score: 9, hue: "pink",
    detail: "Test architecture, automation frameworks and performance plans across healthcare, finance and SaaS.",
    tools: ["Selenium", "Cypress", "Postman", "Pytest", "xUnit", "K6", "Grafana", "JMeter / Taurus", "Browserstack", "Blazemeter", "Saucelabs", "SoapUI"] },
  { name: "DevOps & Cloud", score: 8, hue: "blue",
    detail: "CI/CD pipelines, Azure DevOps automation, infrastructure as code, Kubernetes and cloud deploys.",
    tools: ["AWS", "Azure DevOps", "Kubernetes", "Argo", "Docker", "Ansible", "Rundeck", "Jenkins", "Bamboo", "SonarQube", "Artifactory", "Maven", "vSphere / ESXi", "IaC", "Cloudflare Workers"] },
  { name: "Linux", score: 6, hue: "yellow",
    detail: "Runs Linux for daily work and development, with server vulnerability compliance for 100+ servers at Texas HHSC.",
    tools: ["Debian", "Red Hat", "Unix", "Bash", "ARCHER vulnerability management"] },
  { name: "AI Development", score: 6, hue: "violet",
    detail: "Agentic AI coding with Grok Bot, orchestrating a multi-agent team through markdown instructions and reusable skills. Also led OCR and AI image-training work at Texas HHSC.",
    tools: ["Agentic AI coding", "Grok Bot", "Multi-agent orchestration", "Markdown skills", "Graphify", "Archify", "OCR", "LLMs"] },
  { name: "Software Development", score: 6, hue: "teal",
    detail: "Web apps, automation and tooling in Python and TypeScript, built with AI agents.",
    tools: ["Python", "JavaScript", "TypeScript", "Java", "Ruby", "React", "Node.js", "Flask", "HTML & CSS", "ChatOps (Teams adaptive cards)"] },
  { name: "Game Development", score: 7, hue: "green",
    detail: "Designs and ships sports sims, dice games and a card game for the web and Android.",
    tools: ["Three.js", "PWA", "Game design", "Simulation tuning"] },
  { name: "Trading & Fintech", score: 6, hue: "orange",
    detail: "Trading bots, exchange API clients and blockchain experiments in Python and Node.js.",
    tools: ["OANDA", "Bittrex", "Broker APIs", "Blockchain", "Python"] }
];
