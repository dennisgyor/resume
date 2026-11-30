/*
 * SKILL WHEELS DATA
 * Edit ratings here. score is 1 to 10. detail is the short line shown on hover or tap.
 * hue picks the ring colour for the whole category (see --hue-* in css/site.css).
 */
window.SKILL_WHEELS = [
  {
    category: "Languages",
    hue: "amber",
    skills: [
      { name: "Python", score: 8, detail: "Pyttrex, oandapybot, blockchain_python, Flask apps and test frameworks." },
      { name: "JavaScript", score: 8, detail: "Front ends, Node tooling, Three.js and browser games." },
      { name: "TypeScript", score: 7, detail: "Acoustica, D-Roll Baseball and Hook and Cross are TypeScript codebases." },
      { name: "Ruby", score: 6, detail: "Selenium and Watir test suites, an auth token CLI and a load-test harness." },
      { name: "Bash", score: 7, detail: "Linux ops, deploy scripts and day-to-day automation." }
    ]
  },
  {
    category: "Frontend & 3D",
    hue: "cyan",
    skills: [
      { name: "React", score: 7, detail: "Component-driven web apps, including Acoustica." },
      { name: "HTML & CSS", score: 8, detail: "Responsive, accessible layouts, like this page." },
      { name: "Three.js", score: 6, detail: "3D dice and scenes for Baseball Dice." },
      { name: "PWA", score: 7, detail: "Installable, offline-capable web apps that ship to Android, like D-Roll Baseball." }
    ]
  },
  {
    category: "Backend & Cloud",
    hue: "blue",
    skills: [
      { name: "AWS", score: 7, detail: "EC2 deploys, custom AMIs, message queues and Lambda functions." },
      { name: "Cloudflare Workers", score: 7, detail: "Edge APIs and hosting for web apps." },
      { name: "Flask", score: 6, detail: "Lightweight Python services, like HarmonyTest." },
      { name: "Node.js", score: 6, detail: "Services, build tooling and the psifos blockchain experiment." },
      { name: "Azure", score: 5, detail: "Designed monitoring-node failover with Azure Traffic Manager at IPsoft." }
    ]
  },
  {
    category: "AI & Agents",
    hue: "violet",
    skills: [
      { name: "AI agents", score: 8, detail: "Run teams of AI agents that design, build and test products." },
      { name: "LLM tooling", score: 8, detail: "Prompt, tool and workflow design for LLM-driven apps." },
      { name: "AI trading signals", score: 6, detail: "LLM-assisted decision making in a private trading bot." }
    ]
  },
  {
    category: "Game Dev",
    hue: "green",
    skills: [
      { name: "Game design", score: 7, detail: "Rules, progression and balance across four games." },
      { name: "Sports sims", score: 7, detail: "Football franchise sim and two baseball dice games." },
      { name: "Card & turn logic", score: 7, detail: "Real-time, turn-based card play in Hook and Cross." },
      { name: "3D dice physics", score: 6, detail: "Two six-sided dice rolled in Three.js." }
    ]
  },
  {
    category: "Trading & Fintech",
    hue: "coral",
    skills: [
      { name: "Trading bots", score: 7, detail: "Forex bot on OANDA, crypto tooling and an AI-driven trading bot." },
      { name: "Exchange APIs", score: 7, detail: "Bittrex, OANDA and broker APIs from Python." },
      { name: "Blockchain", score: 6, detail: "Built a blockchain from scratch in Python and a voting token in Node." },
      { name: "Financial systems", score: 6, detail: "Quality lead on a platform processing about $1B a year at Hanger." }
    ]
  },
  {
    category: "DevOps",
    hue: "yellow",
    skills: [
      { name: "Linux", score: 8, detail: "Debian and Red Hat in production for years." },
      { name: "CI/CD", score: 8, detail: "Jenkins, Bamboo and Hudson pipelines. Cut one deploy from over an hour to 16 minutes." },
      { name: "Docker", score: 7, detail: "Containerised test suites and a Ghost blog stack with NGINX." },
      { name: "Ansible", score: 7, detail: "Playbooks for upgrades and config, like PT_Ansible." },
      { name: "Monitoring", score: 7, detail: "Nagios, incident bridges and SLAs for global clients." },
      { name: "Puppet & Foreman", score: 6, detail: "Fleet-wide Meltdown/Spectre and PCI patching with Foreman/Katello." }
    ]
  },
  {
    category: "Quality & Leadership",
    hue: "pink",
    skills: [
      { name: "Test automation", score: 9, detail: "Selenium, Postman, Saucelabs, Watir and Ranorex frameworks." },
      { name: "Performance testing", score: 8, detail: "JMeter and Blazemeter load and performance plans." },
      { name: "Eng leadership", score: 9, detail: "Built and rebuilt engineering and QA orgs, onshore and offshore." },
      { name: "Agile & Scrum", score: 9, detail: "SDLC design, Scrum mastering and Kanban across many teams." },
      { name: "Release management", score: 9, detail: "Release, branching and deployment models at most stops." },
      { name: "Atlassian admin", score: 9, detail: "Company-wide Jira, Confluence and Bamboo administration." }
    ]
  }
];
