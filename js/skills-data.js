/*
 * SKILL WHEELS DATA
 * One wheel per director-level skill area. Edit a score (1 to 10), the detail line,
 * or the tools chips here and the page updates. No other file needs to change.
 * hue picks the ring colour (see --hue-* in css/site.css).
 */
window.SKILL_WHEELS = [
  { name: "Engineering Leadership", score: 7, hue: "amber",
    detail: "Led operations and engineering at Texas HHSC and Cerity, and built or rebuilt QA and engineering orgs at American Homes for Rent, Hanger, PostUp and IPsoft, onshore and offshore.",
    tools: ["Org design", "Engineering KPIs", "Hiring", "Offshore teams", "Vendor management", "Mentoring", "Blameless culture"] },
  { name: "Project & Product Management", score: 9, hue: "coral",
    detail: "Large cross-functional programs for the State of Texas, SDLC design and releases, including a $32M EHR rollout and executive briefings.",
    tools: ["Agile / Scrum", "Kanban", "Jira", "Confluence", "SharePoint", "Power Apps", "Procurement & budgets", "Release management", "MS Project"] },
  { name: "Technology Consulting", score: 8, hue: "cyan",
    detail: "Process, documentation and org structure for clients, including the work that helped Vision Security meet Cisco's acquisition requirements.",
    tools: ["Process design", "ITIL", "Architecture review", "Vendor & contract management", "Legislative IT impact analysis", "Proofs of concept"] },
  { name: "Quality Engineering & Test Strategy", score: 9, hue: "pink",
    detail: "Test architecture, automation frameworks and performance plans across healthcare, finance and SaaS.",
    tools: ["Selenium", "Cypress", "Postman", "Pytest", "xUnit", "K6", "Grafana", "JMeter / Taurus", "Browserstack", "Blazemeter", "Saucelabs", "SoapUI"] },
  { name: "DevOps & Cloud", score: 8, hue: "blue",
    detail: "CI/CD pipelines, cloud deploys and fleet patching. Cut one deploy from over an hour to 16 minutes.",
    tools: ["AWS", "Azure DevOps", "Kubernetes", "Argo", "Docker", "Ansible", "Rundeck", "Jenkins", "Bamboo", "SonarQube", "Artifactory", "Maven", "vSphere / ESXi", "IaC", "Cloudflare Workers"] },
  { name: "Linux", score: 6, hue: "yellow",
    detail: "Ran production Linux platforms and monitoring, org-wide Meltdown/Spectre and PCI patching, and vulnerability compliance for 100+ servers at Texas HHSC.",
    tools: ["Debian", "Red Hat", "Unix", "Bash", "Foreman / Katello", "Nagios", "ARCHER vulnerability management"] },
  { name: "AI Development", score: 6, hue: "violet",
    detail: "Builds products with teams of AI agents, led OCR and AI image-training work for document scanning at Texas HHSC, and built an AI-driven trading bot.",
    tools: ["AI agents", "LLMs", "OCR", "AI image training", "Prompt and tool design", "Python", "TypeScript"] },
  { name: "Software Development", score: 7, hue: "teal",
    detail: "Hands-on builder of web apps, CLIs and services, from Acoustica to open-source Python tools.",
    tools: ["Python", "JavaScript", "TypeScript", "Java", "Ruby", "React", "Node.js", "Flask", "HTML & CSS", "ChatOps (Teams adaptive cards)"] },
  { name: "Game Development", score: 7, hue: "green",
    detail: "Designs and ships sports sims, dice games and a card game for the web and Android.",
    tools: ["Three.js", "PWA", "Game design", "Simulation tuning"] },
  { name: "Trading & Fintech", score: 6, hue: "orange",
    detail: "Trading bots, exchange API clients and blockchain experiments, plus quality lead on a platform processing about $1B a year.",
    tools: ["OANDA", "Bittrex", "Broker APIs", "Blockchain", "Python"] }
];
