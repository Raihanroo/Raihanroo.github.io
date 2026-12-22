/* =========================================================
   Raihan Islam — Portfolio: data + interactions
   Source: Curriculum Vitae + DevOps STAR Resume
   ========================================================= */
'use strict';

/* ---------------- profile ---------------- */

const PROFILE = {
  name: 'Raihan Islam',
  alias: 'Raihan Islam (Ashab)',
  role: 'Junior DevOps Engineer',
  tagline: 'Linux · Docker · CI/CD · AWS',
  email: 'raihanroo21@gmail.com',
  phone: '+880 1521-107013',
  phoneRaw: '+8801521107013',
  github: 'https://github.com/Raihanroo',
  linkedin: 'https://linkedin.com/in/raihan-ashab-068021166',
  location: 'Dhaka, Bangladesh',
  openTo: 'Open to relocate to Riyadh, Saudi Arabia'
};

/* ---------------- roles ---------------- */

const ROLES = [
  {
    href: '#work',
    t: 'Cloud & DevOps Engineer',
    also: 'AWS · Docker · CI/CD · Infrastructure as Code',
    pitch: 'I automate the path from commit to production and keep the infrastructure secure by default.',
    ev: [
      'Infrastructure as Code with AWS CloudFormation — a VPC, subnet, security group and Ubuntu 24.04 EC2 instance provisioned from a template on every push to main',
      'Keyless GitHub-to-AWS deployments using OIDC federation with a least-privilege IAM role, removing static credential exposure entirely',
      'Gated CI/CD pipelines in GitHub Actions running linting, unit tests and Trivy vulnerability scans before anything is published',
      'Linux hardening: key-only SSH, custom port, disabled root and password authentication, automated health checks and log rotation'
    ],
    l: 'See the pipelines'
  },
  {
    href: '#work',
    t: 'Backend & Data Engineer',
    also: 'Python · Django · PostgreSQL · SQL Server',
    pitch: 'I build REST APIs and data models — then keep them running when production breaks.',
    ev: [
      'Python and Django REST Framework APIs with normalised schemas and tuned SQL queries for a live CRM',
      'PostgreSQL index tuning and SQL Server administration, certified MSSQL-DMA through BUET (BK-IAC)',
      'Resolved a critical production 502 outage by diagnosing a missing API key and deprecated model configuration, restoring service availability',
      'Two open-source packages published to PyPI and npm, built from production email-automation code'
    ],
    l: 'See the backend work'
  },
  {
    href: '#work',
    t: 'Linux & Systems Engineer',
    also: 'Ubuntu · Nginx · SSH hardening · Bash',
    pitch: 'I harden Linux servers and test them under load, then automate the upkeep so they stay stable.',
    ev: [
      'Scripted Bash routines to isolate a restricted service account and run live-monitored CPU, memory and disk stress tests',
      'SSH hardened with key-only login, a custom port and root/password authentication disabled, limited to one allowed user',
      'Automated 5-minute health checks, nightly cleanups and daily log rotation with cron and logrotate',
      'Ubuntu 24.04 EC2 instances with Nginx, configured from CloudFormation templates'
    ],
    l: 'See the lab'
  }
];

/* ---------------- stats ---------------- */

const STATS = [
  { n: '25+', l: 'Projects on GitHub' },
  { n: '2', l: 'Packages published' },
  { n: '3', l: 'Languages spoken' },
  { n: '2', l: 'Production outages resolved' }
];

const HSTATS = [
  { n: 'EMCS', l: 'Comilla Univ.' },
  { n: 'AWS', l: 'Lambda · EC2 · S3' },
  { n: '2', l: 'Published packages' },
  { n: '3', l: 'Languages' }
];

/* ---------------- projects ---------------- */

const PROJECTS = [
  {
    id: 'email-toolkit',
    feat: 1,
    repo: 'Email-Automation-Widget',
    tags: ['Open Source', 'Backend', 'Python'],
    c1: '#1a3324', c2: '#4a8a5c',
    stack: ['Python', 'Django', 'Django REST Framework', 'React', 'TypeScript', 'PostgreSQL', 'Gemini API'],
    title: 'Email automation toolkit — published on PyPI and npm',
    metric: '2',
    ml: 'published packages',
    sum: 'A drop-in bulk and templated email automation library for Django, with a matching React component set for the composer, templates and logs. Both packages are published and installable.',
    val: 'Code that lives inside one application rots the moment a second application needs it. Extracting the module forced the API to be genuinely generic and the docs to assume a stranger — which is exactly what happens once it is on a public registry and someone else installs it.',
    flow: ['Production CRM need', 'Module extracted & generalised', 'django-email-toolkit on PyPI', 'react-email-toolkit on npm', 'Reused by new projects'],
    pts: [
      'django-email-toolkit ships CC/BCC-safe bulk sending, placeholder templates, attachments and pluggable AI content generation with Gemini built in',
      'react-email-toolkit provides Composer, Templates and Logs React components with no Tailwind or CSS setup required',
      'Both are published at version 0.1.0 and install directly with pip and npm',
      'Built from an email automation module I wrote for a live Django and Next.js CRM, where it removed a manual outreach bottleneck',
      'Generic by design — no project-specific assumptions leak into the public API',
      'Documented for strangers, because a published package has to work for whoever installs it next'
    ]
  },
  {
    id: 'iac-oidc',
    feat: 1,
    repo: 'bongodev-cloudformation-github-actions',
    tags: ['IaC', 'CI/CD', 'Security'],
    c1: '#3a1340', c2: '#8a2f7c',
    stack: ['AWS CloudFormation', 'GitHub Actions', 'OIDC', 'IAM', 'EC2', 'VPC', 'Nginx', 'Ubuntu 24.04'],
    title: 'Infrastructure as Code with GitHub Actions & CloudFormation',
    metric: '0',
    ml: 'static AWS keys',
    sum: 'A CloudFormation template that provisions a VPC, public subnet, security group and an Nginx-configured Ubuntu 24.04 EC2 instance, triggered automatically on every push to main.',
    val: 'Manual environment setup does not scale and cannot be audited. Declaring the whole network as a template means the environment is reproducible from a single command and the change history lives in git. The second half removed static credentials entirely — OIDC federation means there is no long-lived access key left to leak or rotate.',
    flow: ['Push to main', 'GitHub Actions triggers', 'OIDC token issued', 'CloudFormation stack created', 'EC2 + Nginx live'],
    pts: [
      'CloudFormation template provisions VPC, public subnet, security group and an Ubuntu 24.04 EC2 instance with Nginx configured',
      'The stack is created and updated automatically by a GitHub Actions workflow on every push to main',
      'GitHub-to-AWS OIDC federation replaces long-lived access keys with a short-lived, least-privilege IAM role',
      'Removing static credentials eliminates the largest credential-exposure risk in any CI pipeline',
      'Everything is reproducible from code — no console clicking and no undocumented manual steps',
      'Infrastructure and application code are versioned, reviewed and rolled back the same way'
    ]
  },
  {
    id: 'expense-ci',
    feat: 1,
    repo: 'expense-traker-ci-cd',
    tags: ['CI/CD', 'Containers', 'Security'],
    c1: '#123a3a', c2: '#1f8a8a',
    stack: ['GitHub Actions', 'Docker', 'Trivy', 'Docker Hub', 'AWS EC2', 'JavaScript'],
    title: 'Expense Tracker — secured CI/CD pipeline',
    metric: '3',
    ml: 'gates before deploy',
    sum: 'An end-to-end delivery pipeline running automated linting, unit tests and Trivy vulnerability scans before pushing commit-tagged builds to Docker Hub and deploying to AWS EC2.',
    val: 'Speed without safety is how outages happen. A build that fails a scan never gets published, and images are tagged with the commit SHA so exactly what ran in CI is what runs in production — no mutable tag ambiguity.',
    flow: ['Commit', 'Lint + unit test', 'Trivy scan', 'Build image', 'SHA tag to Docker Hub', 'Deploy to EC2'],
    pts: [
      'Three gates run before anything ships: linting, unit tests and Trivy vulnerability scanning',
      'A failing scan blocks publication, so vulnerable images never reach the registry',
      'Images are tagged with the commit SHA, giving every deployed artefact a traceable identity',
      'Docker Compose defines the service topology and is deployed straight onto an AWS EC2 instance',
      'GitHub feature-branch workflow keeps the main branch releasable at all times',
      'Every run is visible in the Actions tab — the exact stage that failed and why is never a guess'
    ]
  },
  {
    id: 'mcp-agent',
    feat: 1,
    repo: 'ai-docker-monitoring-agent-mcp',
    tags: ['Automation', 'AI', 'Python'],
    c1: '#0f2a44', c2: '#2d6ca8',
    stack: ['Python', 'Docker Compose', 'MCP', 'Gemini API', 'Linux', 'Docker Engine API'],
    title: 'AI-powered Docker monitoring agent (MCP)',
    metric: '5',
    ml: 'diagnostic tools',
    sum: 'A read-only Model Context Protocol server exposing five Docker Engine diagnostic tools — container status, health and logs — so an AI assistant can investigate container problems without shell access.',
    val: 'The hard part of MCP is not the model, it is the boundary. Keeping every tool strictly read-only means the agent can diagnose a failing container without any risk of changing it, and that safety property holds no matter how creative the model gets with tool selection.',
    flow: ['User question', 'MCP client', 'Read-only tool call', 'Docker Engine API', 'Structured diagnosis'],
    pts: [
      'Implemented in Python as a read-only MCP server exposing five Docker Engine diagnostic tools',
      'Tools cover container status, health state and log retrieval — inspection without mutation',
      'Validated across five simulated failure and recovery scenarios to prove the diagnosis path holds',
      'Turns raw Docker output into structured, explained findings, speeding up container troubleshooting',
      'Docker Compose brings the stack up locally with the MCP server wired to the Docker socket',
      'Gemini API drives the assistant layer, with the MCP protocol keeping the tool contract provider-neutral'
    ]
  },
  {
    id: 'backup',
    feat: 1,
    repo: 'task-s3-lambda-dynamodb-s3backup_redacted',
    tags: ['Serverless', 'AWS', 'Automation'],
    c1: '#2b1a3d', c2: '#7b3fa0',
    stack: ['AWS Lambda', 'DynamoDB', 'S3', 'EventBridge', 'CloudWatch', 'Python', 'IAM'],
    title: 'Serverless backup & file-upload pipelines',
    metric: '2',
    ml: 'event-driven pipelines',
    sum: 'Scheduled S3 backups through Lambda triggered by EventBridge, plus an event-driven upload pipeline that captures S3 object metadata and persists it into DynamoDB.',
    val: 'Backups nobody has tested are not backups. Doing it serverlessly removes the cron host from the failure surface entirely, and per-function IAM roles mean a compromised function cannot reach resources it was never given.',
    flow: ['EventBridge schedule', 'Lambda trigger', 'Export to S3', 'Log to CloudWatch', 'Metadata to DynamoDB'],
    pts: [
      'Automated scheduled S3 data backups using Lambda import/export functions triggered by EventBridge',
      'Per-function IAM roles give each function only the permissions it needs — no shared credentials',
      'CloudWatch logging captures every execution, so a failed backup is visible rather than silent',
      'Event-driven upload pipeline captures S3 object metadata and persists structured records into DynamoDB',
      'Eliminates the cron host from the failure surface, so there is no server to patch or monitor',
      'Provides a reliable disaster-recovery path with a documented, repeatable restore procedure'
    ]
  },
  {
    id: 'docker-watch',
    feat: 1,
    repo: 'Docker_Watch',
    tags: ['Automation', 'Python', 'CLI'],
    c1: '#3d2a1a', c2: '#b07a3c',
    stack: ['Python', 'Docker Engine API', 'Telegram', 'Discord', 'YAML', 'pytest', 'MIT License'],
    title: 'Docker Watch — monitoring, alerting & auto-heal CLI',
    metric: '10',
    ml: 'CLI commands',
    sum: 'A lightweight, zero-configuration CLI and background daemon that watches Docker containers, alerts when something breaks, and can heal containers automatically. No dashboard server, no database to install.',
    val: 'Existing tools are either dashboard-heavy or purely interactive, and both need extra setup. The bet here was that a small team or a solo engineer wants to know something is broken from the terminal or a phone notification, without paying for or standing up another service. Zero configuration means it works with no config file at all.',
    flow: ['dwatch daemon start', 'Poll Docker Engine', 'Threshold breach detected', 'Alert sent with log tail', 'Auto-heal if enabled'],
    pts: [
      'dwatch top renders a live, colour-coded dashboard of CPU, memory, network and container health',
      'dwatch doctor audits for dangling images, root containers and missing healthchecks; dwatch history records crashes and resource spikes over a period',
      'Telegram and Discord alert channels carry the container name, the reason and the last few log lines',
      'Alerts are rate limited per container and per event kind — at most one of each kind every ten minutes by default',
      'Auto-heal restarts crashed or unhealthy containers, with a capped attempt budget so a genuinely broken container is not restarted forever',
      'Credentials come from environment variables and config supports ${VARIABLE} placeholders, so the config file is safe to commit',
      'Layered architecture with ports and adapters, covered by 20 pytest modules including redaction, healing and lifecycle tests'
    ]
  },
  {
    id: 'linux-hardening',
    feat: 0,
    repo: 'Docker_Watch',
    tags: ['Linux', 'Security', 'Ops'],
    c1: '#1a3324', c2: '#4a8a5c',
    stack: ['Bash', 'Linux', 'SSH', 'cron', 'logrotate', 'stress', 'tmpfs'],
    title: 'Linux load testing & system hardening lab',
    metric: '5',
    ml: 'min health checks',
    sum: 'Bash routines that isolate a restricted service account, mount a tmpfs volume and run live-monitored CPU, memory and disk stress tests — paired with hardened SSH and automated health checks.',
    val: 'Hardening a server only means something if you can also show it survives load. Running the stress tests against the hardened configuration proves the SSH lockdown and the automated health checks work under pressure, not just on an idle machine.',
    flow: ['Isolate service account', 'Mount tmpfs', 'Run stress tests', 'Monitor live', 'Harden SSH', 'Automate checks'],
    pts: [
      'Scripted Bash routines isolate a restricted service account and mount a tmpfs volume for isolated testing',
      'Executed live-monitored CPU, memory and disk stress tests to benchmark system stability under peak load',
      'Fortified SSH access with key-only login, a custom port, and disabled root and password authentication',
      'Restricted SSH to a single allowed user, closing off the default credential paths entirely',
      'Automated five-minute health checks, nightly cleanups and daily log rotation via cron',
      'Logrotate keeps disk usage bounded without manual cleanup, so a degraded disk cannot take the host down'
    ]
  },
  {
    id: 'fems',
    feat: 0,
    repo: 'expense',
    tags: ['Full-Stack', 'Backend'],
    c1: '#123a3a', c2: '#1f8a8a',
    stack: ['Flutter', 'Django REST Framework', 'PostgreSQL', 'RBAC', 'REST API'],
    title: 'Family expense management system',
    metric: '25+',
    ml: 'REST endpoints',
    sum: 'A multi-user expense tracking platform with role-based access control, automated spending-threshold budget alerts and more than 25 REST API endpoints backed by PostgreSQL.',
    val: 'Budget alerts only work if they fire before the money is gone, not after. Threshold checks run on write, so the alert reflects the transaction that crossed the line rather than a nightly reconciliation that arrives too late to act on.',
    flow: ['User logs in', 'RBAC checks role', 'Expense recorded', 'Threshold evaluated', 'Budget alert fired'],
    pts: [
      'Delivered a multi-user platform with role-based access control enforced on every endpoint',
      'Automated spending-threshold budget alerts that fire as a transaction crosses the limit',
      'More than 25 REST API endpoints built on Django REST Framework and backed by PostgreSQL',
      'Flutter frontend delivers one codebase across mobile and desktop',
      'Per-user data isolation enforced at the API layer rather than relying on the client',
      'Modular Django application structure keeps each feature independently testable'
    ]
  },
  {
    id: 'log-monitoring',
    feat: 0,
    repo: 'log-monitoring',
    tags: ['Automation', 'Ops'],
    c1: '#0f2a44', c2: '#2d6ca8',
    stack: ['Python', 'Linux', 'logrotate', 'cron', 'systemd'],
    title: 'Log monitoring & rotation automation',
    metric: '24/7',
    ml: 'log coverage',
    sum: 'Automated log rotation, health checks and cleanup routines for Linux services, keeping disk usage bounded and failures visible without manual intervention.',
    val: 'Unmonitored servers fail quietly. Turning logs into a rotation and alerting routine means a full disk or a dead service surfaces as a notification instead of as an outage discovered by a user.',
    flow: ['Service writes logs', 'Rotation triggers', 'Files compressed + archived', 'Health check runs', 'Cleanup on schedule'],
    pts: [
      'Automated daily log rotation so disk usage stays bounded on long-running hosts',
      'Five-minute health checks catch a stopped or degraded service quickly',
      'Nightly cleanup routines remove stale artefacts on a predictable schedule',
      'Written in Python and Bash so it runs anywhere a shell does',
      'Covers the observability gap between "it deployed" and "it is still running"',
      'Designed to be idempotent — running it twice produces the same result, never duplicate files'
    ]
  },
  {
    id: 'incident-app',
    feat: 0,
    repo: 'my-incident-app-pc',
    tags: ['Automation', 'Ops'],
    c1: '#2b1a3d', c2: '#7b3fa0',
    stack: ['JavaScript', 'Node.js', 'Linux', 'Incident Response'],
    title: 'Personal incident response application',
    metric: '24/7',
    ml: 'on-call coverage',
    sum: 'A purpose-built incident application that tracks outages, timelines and remediation steps for systems I run myself.',
    val: 'When something breaks at 2am, the bottleneck is not the fix — it is reconstructing what happened. Writing my own incident tracker means the timeline, the cause and the remediation are recorded at the moment they happen, not reconstructed afterwards from memory.',
    flow: ['Incident declared', 'Timeline captured', 'Cause identified', 'Remediation applied', 'Post-mortem recorded'],
    pts: [
      'Tracks incidents with a full timeline so the sequence of events survives the night',
      'Records remediation steps as they are applied, not reconstructed later from memory',
      'Built in JavaScript and Node.js to run cheaply alongside the services it monitors',
      'Covers the gap between "something is down" and "here is what happened and what fixed it"',
      'Written for the systems I operate personally, so it matches how I actually work on-call',
      'Keeps post-mortems structured rather than living in scattered chat messages'
    ]
  },
  {
    id: 'terraform',
    feat: 0,
    repo: 'terra',
    tags: ['IaC', 'AWS'],
    c1: '#1a3324', c2: '#4a8a5c',
    stack: ['Terraform', 'HCL', 'AWS', 'Terraform Cloud'],
    title: 'Terraform infrastructure definitions',
    metric: 'HCL',
    ml: 'declarative config',
    sum: 'Terraform configurations defining AWS infrastructure declaratively, so environments are described in code rather than assembled by hand.',
    val: 'CloudFormation and Terraform solve the same problem with different trade-offs. Working across both means choosing the tool that fits the organisation rather than defaulting to one and treating the other as an afterthought.',
    flow: ['Declare resources in HCL', 'terraform plan', 'Review the diff', 'terraform apply', 'State tracked'],
    pts: [
      'Declarative AWS infrastructure written in HCL rather than assembled through the console',
      'Plan-and-diff workflow surfaces exactly what will change before it is applied',
      'Keeps environment definitions reviewable and versioned like application code',
      'State tracking makes drift between the declared and the actual environment visible',
      'Complements the CloudFormation work — both approaches covered across real deployments',
      'Focuses on the AWS services used in production: EC2, VPC, IAM, S3 and Lambda'
    ]
  }
];

/* ---------------- experience ---------------- */

const JOBS = [
  {
    co: 'Innovative TechWorks Group',
    d: 'Backend & Automation Intern',
    du: 'Full-time internship',
    pl: 'Dhaka, Bangladesh',
    t: 'Backend & Automation Intern',
    b: [
      ['Email automation at scale', 'Engineered an email automation module supporting bulk dispatch and CC/BCC routing for a live Django and Next.js CRM, eliminating a manual outreach bottleneck.'],
      ['Production incident recovery', 'Resolved a critical production 502 outage by diagnosing a missing API key and deprecated model configuration, restoring uninterrupted service availability.'],
      ['Data architecture', 'Architected normalised database schemas, tuned SQL queries and built Django REST Framework endpoints to improve application data retrieval efficiency.'],
      ['Release coordination', 'Coordinated feature-branch merges and staging releases with the project lead inside an agile workflow, maintaining clean version control and reliable deployments.']
    ]
  },
  {
    co: 'Innovative Skills Ltd',
    d: 'Backend AI Developer Intern',
    du: 'Full-time internship',
    pl: 'Dhaka, Bangladesh',
    t: 'Backend AI Developer Intern',
    b: [
      ['API development', 'Developed Python and Django REST APIs that exposed backend data processing to clients and internal workflows.'],
      ['Query performance', 'Tuned PostgreSQL indexes to accelerate backend data processing and reduce latency on the paths that mattered most under real usage.'],
      ['AI integration', 'Integrated AI-driven automation workflows into backend data processing, connecting model output to the existing application flow.']
    ]
  }
];

/* ---------------- education ---------------- */

const EDU = [
  {
    st: 'done', t: 'Executive Master of Computer Science',
    x: 'Comilla University, Bangladesh',
    d: '2024 – 2026'
  },
  {
    st: 'done', t: 'Bachelor of Arabic Language',
    x: 'Umm Al-Qura University, Saudi Arabia',
    d: '2019 – 2024'
  },
  {
    st: 'done', t: 'Cloud Engineering Master Class',
    x: 'BongoDev · AWS Lambda, DynamoDB, S3, EventBridge',
    d: ''
  },
  {
    st: 'done', t: 'Microsoft SQL Server Database Management & Administration',
    x: 'MSSQL-DMA',
    d: ''
  }
];

/* ---------------- skills ---------------- */

const SKILLS = [
  {
    g: 'CI/CD & Containers', lv: 'Core strength',
    s: ['GitHub Actions', 'Docker', 'Docker Compose', 'Docker Hub', 'Trivy', 'Feature-branch workflow']
  },
  {
    g: 'Cloud (AWS)', lv: 'Core strength',
    s: ['EC2', 'VPC', 'IAM', 'OIDC', 'Lambda', 'S3', 'DynamoDB', 'EventBridge', 'CloudWatch', 'CloudFormation']
  },
  {
    g: 'Linux & Systems', lv: 'Core strength',
    s: ['Ubuntu', 'Nginx', 'SSH hardening', 'cron', 'logrotate', 'system monitoring', 'load testing']
  },
  {
    g: 'IaC & Scripting', lv: 'Core strength',
    s: ['AWS CloudFormation', 'Bash', 'Python', 'YAML']
  },
  {
    g: 'Backend & Data', lv: 'Daily driver',
    s: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'SQL Server', 'SQL', 'JavaScript']
  },
  {
    g: 'Frontend & Mobile', lv: 'Working knowledge',
    s: ['React', 'Next.js', 'TypeScript', 'Flutter', 'HTML', 'CSS']
  },
  {
    g: 'AI & Automation', lv: 'Working knowledge',
    s: ['MCP', 'Gemini API', 'n8n', 'REST API design']
  },
  {
    g: 'Languages', lv: 'Trilingual',
    s: ['Bangla (native)', 'English (fluent)', 'Arabic (fluent)']
  }
];

/* ---------------- facts ---------------- */

const FACTS = [
  { b: 'Based in', s: 'Dhaka, Bangladesh — open to relocate to Riyadh' },
  { b: 'Focus', s: 'Junior DevOps Engineer — Linux, Docker, CI/CD, AWS' },
  { b: 'Education', s: 'EMCS, Comilla University · B.A. Hons. Arabic, Umm Al-Qura' },
  { b: 'Languages', s: 'Bengali (native), English (fluent), Arabic (fluent)' },
  { b: 'Published', s: 'django-email-toolkit on PyPI · react-email-toolkit on npm' },
  { b: 'Availability', s: 'Open to on-site roles in Saudi Arabia and remote positions' }
];

/* ---------------- contact ---------------- */

const CONTACT_ROWS = [
  { lb: 'Email', vl: 'raihanroo21@gmail.com', href: 'mailto:raihanroo21@gmail.com' },
  { lb: 'Phone', vl: '+880 1521-107013', href: 'tel:+8801521107013' },
  { lb: 'GitHub', vl: 'github.com/Raihanroo', href: 'https://github.com/Raihanroo' },
  { lb: 'LinkedIn', vl: 'linkedin.com/in/raihan-ashab', href: 'https://linkedin.com/in/raihan-ashab-068021166' },
  { lb: 'PyPI', vl: 'pypi.org/project/django-email-toolkit', href: 'https://pypi.org/project/django-email-toolkit/' },
  { lb: 'npm', vl: 'npmjs.com/package/react-email-toolkit', href: 'https://www.npmjs.com/package/react-email-toolkit' },
  { lb: 'Location', vl: 'Dhaka, Bangladesh (UTC+6)' }
];

/* ---------------- hero orbit ---------------- */

const ORB_TAGS = [
  'Docker', 'AWS Lambda', 'GitHub Actions', 'CloudFormation',
  'DynamoDB', 'EventBridge', 'Trivy', 'Linux'
];

/* ---------------- helpers ---------------- */

const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const ARROW = '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
const CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

/* ---------------- hero headline ---------------- */

function typeHeadline() {
  const h1 = $('#h1');
  if (!h1) return;
  const lines = [
    'Automating the path',
    'from <em>commit</em> to <em>production</em>.'
  ];
  let delay = 0;
  h1.innerHTML = lines
    .map((line) => {
      const parts = line.split(/(<em>.*?<\/em>)/g).filter(Boolean);
      const out = parts.map((part) => {
        if (part.startsWith('<em>')) {
          const inner = part.replace(/<\/?em>/g, '');
          delay += 1;
          return `<em class="c" style="animation-delay:${(delay * 0.09).toFixed(2)}s">${inner}</em>`;
        }
        return part
          .split(' ')
          .filter(Boolean)
          .map((w) => {
            delay += 1;
            return `<span class="c" style="animation-delay:${(delay * 0.09).toFixed(2)}s">${w}</span>`;
          })
          .join(' ');
      });
      return `<span class="ln">${out.join(' ')}</span>`;
    })
    .join('');
}

/* ---------------- render: stats ---------------- */

function renderStats() {
  const h = $('#hstats');
  if (h) h.innerHTML = HSTATS.map((s) => `<div class="st"><b>${esc(s.n)}</b><span>${esc(s.l)}</span></div>`).join('');

  const m = $('#mstats');
  if (m) m.innerHTML = STATS.map((s) => `<div class="ms"><b>${esc(s.n)}</b><span>${esc(s.l)}</span></div>`).join('');
}

/* ---------------- render: roles ---------------- */

function renderRoles() {
  const box = $('#tracks');
  if (!box) return;
  box.innerHTML = ROLES.map((r) => `
    <article class="track rv">
      <span class="rt">${esc(r.t)}</span>
      <h3>${esc(r.also)}</h3>
      <p class="pitch">${esc(r.pitch)}</p>
      <ul>${r.ev.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
      <a class="lnk" href="${esc(r.href)}">${esc(r.l)} →</a>
    </article>`).join('');
}

/* ---------------- render: projects ---------------- */

let activeFilter = 'All';

function filterTags() {
  const set = new Set();
  PROJECTS.forEach((p) => p.tags.forEach((t) => set.add(t)));
  return ['All', ...Array.from(set)];
}

function renderFilters() {
  const box = $('#filters');
  if (!box) return;
  box.innerHTML = filterTags()
    .map((t) => `<button type="button" data-f="${esc(t)}" aria-pressed="${t === activeFilter}">${esc(t)}</button>`)
    .join('');

  box.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-f]');
    if (!btn) return;
    activeFilter = btn.dataset.f;
    $$('button[data-f]', box).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === activeFilter)));
    renderProjects();
  });
}

function renderProjects() {
  const grid = $('#pgrid');
  if (!grid) return;
  const list = PROJECTS.filter((p) => activeFilter === 'All' || p.tags.includes(activeFilter));

  grid.innerHTML = list.map((p, i) => `
    <article class="pcard rv" tabindex="0" role="button" data-id="${esc(p.id)}" aria-label="${esc(p.title)} — open details">
      <span class="arrow" aria-hidden="true">${ARROW}</span>
      <div class="thumb" style="background:linear-gradient(135deg,${esc(p.c1)},${esc(p.c2)})">
        <span class="mono">${esc(p.metric)}</span>
      </div>
      <div class="body">
        <h3>${esc(p.title)}</h3>
        <p class="sum">${esc(p.sum)}</p>
        <div class="tagsrow">
          <span class="metric"><b>${esc(p.metric)}</b>${esc(p.ml)}</span>
          ${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}
        </div>
      </div>
      ${p.repo ? `<a class="repolink" href="https://github.com/Raihanroo/${esc(p.repo)}" target="_blank" rel="noopener noreferrer" aria-label="View ${esc(p.title)} on GitHub" onclick="event.stopPropagation()"><svg class="i" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg><span>Code</span></a>` : ''}
    </article>`).join('');

  $$('.pcard', grid).forEach((card, i) => {
    card.style.transitionDelay = `${Math.min(i, 5) * 45}ms`;
  });

  observeReveal(grid);
}

/* ---------------- render: experience ---------------- */

function renderJobs() {
  const box = $('#xl');
  if (!box) return;
  box.innerHTML = JOBS.map((j) => `
    <div class="xrow rv">
      <div class="xmeta">
        <div class="co">${esc(j.co)}</div>
        <div class="d">${esc(j.du)}</div>
        <div class="pl">${esc(j.pl)}</div>
      </div>
      <div class="xbody">
        <h3>${esc(j.t)}</h3>
        <div class="bl">
          ${j.b.map((b) => `<div class="bitem"><b>${esc(b[0])}</b><p>${esc(b[1])}</p></div>`).join('')}
        </div>
      </div>
    </div>`).join('');
}

/* ---------------- render: skills / education / facts / contact ---------------- */

function renderSkills() {
  const box = $('#skg');
  if (!box) return;
  box.innerHTML = SKILLS.map((g) => `
    <div class="skgroup rv">
      <h4>${esc(g.g)}</h4>
      <div class="sk">${g.s.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
      <div class="lv">${esc(g.lv)}</div>
    </div>`).join('');
}

function renderEdu() {
  const box = $('#edu');
  if (!box) return;
  box.innerHTML = EDU.map((e) => `
    <div class="ecard rv">
      <span class="st">${e.st === 'done' ? 'Completed' : 'In progress'}</span>
      <div class="t">${esc(e.t)}</div>
      <div class="x">${esc(e.x)}</div>
      <div class="d">${esc(e.d)}</div>
    </div>`).join('');
}

function renderFacts() {
  const box = $('#facts');
  if (!box) return;
  box.innerHTML = FACTS.map((f) => `<div class="f"><b>${esc(f.b)}</b><span>${esc(f.s)}</span></div>`).join('');
}

function renderContact() {
  const box = $('#cl');
  if (!box) return;
  box.innerHTML = CONTACT_ROWS.map((r) => `
    <div class="row">
      <span class="lb">${esc(r.lb)}</span>
      ${r.href
        ? `<a class="vl" href="${esc(r.href)}"${r.href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(r.vl)}</a>`
        : `<span class="vl">${esc(r.vl)}</span>`}
    </div>`).join('');
}

/* ---------------- project modal ---------------- */

let lastFocus = null;

function openProject(id) {
  const p = PROJECTS.find((x) => x.id === id);
  const modal = $('#modal');
  const mbox = $('#mbox');
  if (!p || !modal || !mbox) return;

  lastFocus = document.activeElement;

  mbox.innerHTML = `
    <div class="mhead">
      <span class="bar2" style="background:linear-gradient(${esc(p.c2)},${esc(p.c1)})"></span>
      <div class="ht">
        <h3 id="mTitle">${esc(p.title)}</h3>
        <p class="msub">${esc(p.sum)}</p>
      </div>
      <button class="mclose" type="button" data-close aria-label="Close">${CLOSE}</button>
    </div>
    <div class="mbody">
      <div class="msec">
        <h4>Why it matters</h4>
        <p>${esc(p.val)}</p>
      </div>
      <div class="msec">
        <h4>How it works</h4>
        <div class="flow">${p.flow.map((f, i) => `${i ? '<span class="fa">→</span>' : ''}<span class="fn">${esc(f)}</span>`).join('')}</div>
      </div>
      <div class="msec">
        <h4>What I built</h4>
        <ul>${p.pts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
      <div class="msec">
        <h4>Stack</h4>
        <div class="mstack">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
      </div>
    </div>
    <div class="mfoot">
      <a class="btn pri" href="#contact" data-close>Discuss this project ${ARROW}</a>
      ${p.repo ? `<a class="btn" href="https://github.com/Raihanroo/${esc(p.repo)}" target="_blank" rel="noopener noreferrer">View source on GitHub</a>` : '<a class="btn" href="https://github.com/Raihanroo" target="_blank" rel="noopener noreferrer">See more on GitHub</a>'}
    </div>`;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeBtn = $('.mclose', mbox);
  if (closeBtn) closeBtn.focus();
}

function closeProject() {
  const modal = $('#modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

/* ---------------- nav / drawer ---------------- */

function initNav() {
  const nav = $('#nav');
  const bar = $('#bar');
  const drawer = $('#drawer');
  const menuBtn = $('#menuBtn');
  const drawerClose = $('#drawerClose');

  const onScroll = () => {
    const y = window.scrollY;
    if (nav) nav.classList.toggle('sc', y > 40);
    if (bar) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = h > 0 ? `${(y / h) * 100}%` : '0%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const setDrawer = (open) => {
    if (!drawer) return;
    drawer.hidden = !open;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (menuBtn) menuBtn.addEventListener('click', () => setDrawer(drawer.hidden));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) setDrawer(false);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawer && !drawer.hidden) setDrawer(false);
      closeProject();
    }
  });

  // active section highlight
  const links = $$('.nlinks a');
  const secs = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (secs.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${en.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach((s) => io.observe(s));
  }
}

/* ---------------- reveal on scroll ---------------- */

let revealObserver = null;

function observeReveal(root) {
  const items = $$('.rv', root || document);
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach((i) => i.classList.add('in'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  }
  items.forEach((i) => {
    if (!i.classList.contains('in')) revealObserver.observe(i);
  });
}

/* ---------------- hero canvas ---------------- */

function initCanvas() {
  const cv = $('#pc');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  if (!ctx) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = null;
  let W = 0;
  let H = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const nodes = [];
  const COUNT = 46;

  function resize() {
    const rect = cv.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.max(1, Math.round(W * dpr));
    cv.height = Math.max(1, Math.round(H * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function seed() {
    nodes.length = 0;
    for (let i = 0; i < COUNT; i++) {
      nodes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1 + Math.random() * 2.2,
        hot: Math.random() > 0.82
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // links
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 20000) {
          const alpha = (1 - Math.sqrt(d2) / 141) * 0.2;
          ctx.strokeStyle = `rgba(20,18,17,${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // nodes
    nodes.forEach((n) => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = n.hot ? 'rgba(255,106,19,.85)' : 'rgba(20,18,17,.32)';
      ctx.fill();
      if (n.hot) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 3.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,106,19,.10)';
        ctx.fill();
      }
    });
  }

  function step() {
    nodes.forEach((n) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });
    draw();
    raf = requestAnimationFrame(step);
  }

  window.addEventListener('resize', resize);
  resize();

  if (reduce) {
    draw();
  } else {
    step();
  }

  // pause when offscreen
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && !raf) {
          step();
        } else if (!en.isIntersecting && raf) {
          cancelAnimationFrame(raf);
          raf = null;
        }
      });
    }, { threshold: 0 });
    io.observe(cv);
  }
}

/* ---------------- project card interactions ---------------- */

function initCards() {
  const grid = $('#pgrid');
  if (!grid) return;
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.pcard');
    if (card) openProject(card.dataset.id);
  });
  grid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.pcard');
    if (!card) return;
    e.preventDefault();
    openProject(card.dataset.id);
  });
}

function initModal() {
  const modal = $('#modal');
  if (!modal) return;
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.closest('[data-close]')) {
      if (e.target.closest('a[href^="#"]')) {
        // let the anchor scroll work
      }
      closeProject();
    }
  });
  // focus trap
  modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = $$('button, a[href], [tabindex]:not([tabindex="-1"])', modal)
      .filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/* ---------------- boot ---------------- */

function init() {
  typeHeadline();
  renderStats();
  renderRoles();
  renderFilters();
  renderProjects();
  renderJobs();
  renderSkills();
  renderEdu();
  renderFacts();
  renderContact();

  initNav();
  initCanvas();
  initOrbit();
  initFormation();
  initCards();
  initModal();

  observeReveal(document);

  const yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/* ---------------- hero orbit (360° tag ring + 3D portrait tilt) ---------------- */

function initOrbit() {
  const orb = $('#orb');
  if (!orb) return;
  const photo = $('.orb-photo', orb);
  const ring = $('.orb-ring', orb);
  if (!ring) return;

  ring.innerHTML = ORB_TAGS.map((t) => `<span class="orb-chip"><i></i>${esc(t)}</span>`).join('');
  const chips = $$('.orb-chip', ring);
  const N = chips.length;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SPEED = 0.32; // radians per second: one full 360° lap every ~20 s
  let running = true;
  let raf = null;
  let t0 = performance.now();

  function place(now) {
    const w = orb.clientWidth;
    const rx = w * 0.46;
    const ry = w * 0.15;
    const cy = -w * 0.02;
    const spin = reduce ? 0 : ((now - t0) / 1000) * SPEED;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 + spin;
      const x = Math.cos(a) * rx;
      const y = cy + Math.sin(a) * ry;
      const depth = (Math.sin(a) + 1) / 2; // 0 = back, 1 = front
      const s = 0.72 + depth * 0.28;
      const op = 0.35 + depth * 0.65;
      const c = chips[i];
      c.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${s.toFixed(3)})`;
      c.style.opacity = op.toFixed(3);
      c.style.zIndex = depth > 0.5 ? 4 : 1;
    }
  }

  function loop(now) {
    if (running) place(now);
    raf = requestAnimationFrame(loop);
  }

  place(performance.now());
  if (!reduce) raf = requestAnimationFrame(loop);

  // pause the loop when the hero is off-screen
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      running = entries[0].isIntersecting;
    }).observe(orb);
  }

  // 3D tilt of the portrait toward the pointer
  if (photo && !reduce && window.matchMedia('(pointer: fine)').matches) {
    orb.addEventListener('pointermove', (e) => {
      const r = orb.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      photo.style.transform = `translateX(-50%) rotateY(${(px * 16).toFixed(2)}deg) rotateX(${(-py * 10).toFixed(2)}deg)`;
    });
    orb.addEventListener('pointerleave', () => {
      photo.style.transform = 'translateX(-50%)';
    });
  }

  window.addEventListener('resize', () => place(performance.now()), { passive: true });
}

/* ---------------- particle formation: dots gather into the portrait ---------------- */

function initFormation() {
  const orb = $('#orb');
  const cv = $('#orbForm');
  const img = $('.orb-photo img', orb || document);
  const photo = $('.orb-photo', orb || document);
  if (!orb || !cv || !img || !photo) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    photo.classList.remove('pending');
    cv.remove();
    return;
  }

  let started = false;
  const run = () => {
    if (started) return;
    started = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = orb.clientWidth;
    const H = orb.clientHeight;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // where the photo sits inside the orb (matches .orb-photo: 74% wide, bottom-anchored)
    const pw = W * 0.74;
    const ph = pw * img.naturalHeight / img.naturalWidth;
    const px = (W - pw) / 2;
    const py = H - ph;

    // sample the cut-out's alpha to get target points
    const off = document.createElement('canvas');
    off.width = Math.round(pw);
    off.height = Math.round(ph);
    const octx = off.getContext('2d');
    octx.drawImage(img, 0, 0, off.width, off.height);
    let data;
    try {
      data = octx.getImageData(0, 0, off.width, off.height).data;
    } catch (e) {
      photo.classList.remove('pending');
      cv.remove();
      return;
    }

    const STEP = 5;
    const parts = [];
    for (let y = 0; y < off.height; y += STEP) {
      for (let x = 0; x < off.width; x += STEP) {
        const a = data[(y * off.width + x) * 4 + 3];
        if (a > 200) {
          parts.push({
            tx: px + x,
            ty: py + y,
            sx: Math.random() * W,
            sy: Math.random() * H,
            d: Math.random() * 0.9,
            org: Math.random() < 0.12
          });
        }
      }
    }

    const DUR = 1.9;
    const t0 = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);

    const frame = (now) => {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      let done = true;
      for (const p of parts) {
        const k = Math.min(Math.max((t - p.d) / DUR, 0), 1);
        if (k < 1) done = false;
        const e = ease(k);
        const x = p.sx + (p.tx - p.sx) * e;
        const y = p.sy + (p.ty - p.sy) * e;
        ctx.fillStyle = p.org ? 'rgba(255,106,19,.9)' : 'rgba(20,18,17,.75)';
        ctx.fillRect(x, y, 1.6, 1.6);
      }
      if (!done) {
        requestAnimationFrame(frame);
      } else {
        photo.classList.remove('pending');
        setTimeout(() => cv.classList.add('done'), 350);
        setTimeout(() => cv.remove(), 1200);
      }
    };
    requestAnimationFrame(frame);
  };

  const go = () => {
    if (img.complete && img.naturalWidth) run();
    else img.addEventListener('load', run, { once: true });
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        io.disconnect();
        go();
      }
    }, { threshold: 0.2 });
    io.observe(orb);
  } else {
    go();
  }
}
