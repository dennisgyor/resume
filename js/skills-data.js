/*
 * SKILL WHEELS DATA
 * One wheel per director-level skill area. Edit a score (1 to 10), the detail line,
 * or the tools chips here and the page updates. No other file needs to change.
 * hue picks the ring colour (see --hue-* in css/site.css).
 */
window.SKILL_WHEELS = [
  { name: "Engineering Leadership", score: 7, hue: "amber",
    detail: "Directed engineering at Cerity and built or rebuilt QA and engineering orgs at Hanger, PostUp and IPsoft, onshore and offshore.",
    tools: ["Org design", "Engineering KPIs", "Hiring", "Mentoring", "Blameless culture"] },
  { name: "Project & Product Management", score: 9, hue: "coral",
    detail: "SDLC design, sprint teams and releases, including a $32M EHR rollout and backlog work with product stakeholders.",
    tools: ["Agile / Scrum", "Kanban", "Jira", "Confluence", "Release management", "MS Project"] },
  { name: "Technology Consulting", score: 8, hue: "cyan",
    detail: "Process, documentation and org structure for clients, including the work that helped Vision Security meet Cisco's acquisition requirements.",
    tools: ["Process design", "Architecture review", "Vendor coordination", "Proofs of concept", "ITIL"] },
  { name: "Quality Engineering & Test Strategy", score: 9, hue: "pink",
    detail: "Test architecture, automation frameworks and performance plans across healthcare, finance and SaaS.",
    tools: ["Selenium", "Postman", "Saucelabs", "JMeter", "SoapUI", "Watir", "Ranorex"] },
  { name: "DevOps & Cloud", score: 8, hue: "blue",
    detail: "CI/CD pipelines, cloud deploys and fleet patching. Cut one deploy from over an hour to 16 minutes.",
    tools: ["AWS", "Azure", "Cloudflare Workers", "Docker", "Ansible", "Puppet", "Jenkins", "Bamboo"] },
  { name: "Linux", score: 6, hue: "yellow",
    detail: "Ran production Linux platforms, monitoring and org-wide Meltdown/Spectre and PCI patching.",
    tools: ["Debian", "Red Hat", "Bash", "Foreman / Katello", "Nagios"] },
  { name: "AI Development", score: 6, hue: "violet",
    detail: "Builds products with teams of AI agents, plus LLM-driven features and an AI-driven trading bot.",
    tools: ["AI agents", "LLMs", "Prompt and tool design", "Python", "TypeScript"] },
  { name: "Software Development", score: 7, hue: "teal",
    detail: "Hands-on builder of web apps, CLIs and services, from Acoustica to open-source Python tools.",
    tools: ["Python", "JavaScript", "TypeScript", "React", "Node.js", "Flask", "Ruby"] },
  { name: "Game Development", score: 7, hue: "green",
    detail: "Designs and ships sports sims, dice games and a card game for the web and Android.",
    tools: ["Three.js", "PWA", "Game design", "Simulation tuning"] },
  { name: "Trading & Fintech", score: 6, hue: "orange",
    detail: "Trading bots, exchange API clients and blockchain experiments, plus quality lead on a platform processing about $1B a year.",
    tools: ["OANDA", "Bittrex", "Broker APIs", "Blockchain", "Python"] }
];
