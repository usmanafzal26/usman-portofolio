// Project content. Honest status labels drive the badges on the site:
//   real        → a real-world project
//   concept     → concept / planned build
//   development → under development
//   planned     → planned, not started
//
// `repo` is intentionally empty for now. Add the GitHub URL to turn the
// "link coming soon" button into a real link.
// Anything in [square brackets] renders as a visible placeholder.

export const statusMeta = {
  real: { label: 'Real-world project', tone: 'green' },
  concept: { label: 'Concept · In development', tone: 'amber' },
  development: { label: 'Under development', tone: 'amber' },
  planned: { label: 'Planned', tone: 'violet' },
};

export const projects = [
  {
    slug: 'aix-monitoring',
    featured: true,
    n: '01',
    title: 'IBM AIX Server Monitoring Automation',
    status: 'real',
    visual: 'monitor',
    summary:
      'Shell-script collectors on IBM Power10 AIX servers push CPU, memory and filesystem metrics via cron to Prometheus Pushgateway; Prometheus and Grafana, deployed with Podman on RHEL, give a live single-pane-of-glass dashboard.',
    tech: ['IBM AIX', 'RHEL', 'Podman', 'Prometheus', 'Grafana', 'Shell scripting', 'Python 3'],
    repo: '',
    objective:
      'Replace manual weekly nmon / Excel reporting with a live dashboard and provide centralized monitoring, so servers no longer need to be inspected one by one.',
    problem:
      'Infrastructure reporting for the AIX servers depended on manual weekly nmon and Excel reporting. That is slow and repetitive, and it means the picture of server health is always out of date.',
    solution:
      'Custom shell scripts on the AIX 7.3 servers collect CPU, memory and filesystem metrics and push them to Prometheus (via Pushgateway) on a schedule using cron. Prometheus, Pushgateway and Grafana run in Podman containers on RHEL 8.8 (ppc64le), and Grafana dashboards present the data live.',
    flowLabel: 'Metrics flow, end to end',
    flow: [
      {
        title: 'IBM AIX servers',
        sub: 'IBM Power10 · AIX 7.3',
        detail:
          'The AIX servers being monitored. Instead of weekly manual reports, each host reports its own metrics.',
      },
      {
        title: 'Collector scripts',
        sub: 'Shell + cron',
        detail:
          'Custom shell scripts collect CPU, memory and filesystem metrics on each AIX server and push them onward on a cron schedule.',
      },
      {
        title: 'Pushgateway',
        sub: 'Podman on RHEL 8.8',
        detail:
          'Receives the metrics pushed from the AIX servers, which cannot easily be scraped directly.',
      },
      {
        title: 'Prometheus',
        sub: 'Podman on RHEL 8.8',
        detail:
          'Stores the metrics as time series so Grafana can query current and historical values.',
      },
      {
        title: 'Grafana dashboards',
        sub: 'Podman on RHEL 8.8',
        detail:
          'Dynamic dashboards with a server-selection dropdown give real-time, single-pane-of-glass monitoring across the AIX estate.',
      },
    ],
    contribution:
      'Deployed Prometheus, Grafana and Pushgateway with Podman on RHEL 8.8 (ppc64le), working through architecture-specific container compatibility issues. Wrote the custom shell scripts that collect metrics from the AIX 7.3 servers and push them to Prometheus via cron. Built the Grafana dashboards, including a server-selection dropdown.',
    outcome:
      'A live dashboard replaced the manual weekly nmon / Excel reporting, giving single-pane-of-glass monitoring of the AIX servers.',
    screenshot: 'Grafana dashboard screenshot — [add a sanitised image to public/images and reference it here]',
    roadmapTitle: 'Delivered',
    roadmap: [
      { label: 'Podman deployment of Prometheus, Pushgateway and Grafana on RHEL 8.8 (ppc64le)', status: 'done' },
      { label: 'Shell collectors for CPU, memory and filesystem metrics, scheduled with cron', status: 'done' },
      { label: 'Grafana dashboards with server-selection dropdown', status: 'done' },
    ],
  },
  {
    slug: 'sharizz-management',
    n: '02',
    title: 'Sharizz Bites & Wrap Management System',
    status: 'concept',
    visual: 'shop',
    summary:
      'A practical business-automation concept for a local food business: sales, stock, customer credit (udhaar), suppliers and daily profit in one place.',
    tech: ['Business automation', 'Requirements', '[Stack to be decided]'],
    repo: '',
    objective:
      'Replace scattered notebooks and memory with a simple system that shows the business owner what is happening each day.',
    problem:
      'Day-to-day running of a local food business involves several things tracked by hand: sales, inventory and stock levels, customer credit (udhaar), supplier payments and, ultimately, how much profit was made today.',
    solution:
      'A lightweight management system designed around the real daily workflow of the shop. This is a concept under development — the modules below are planned scope, and nothing here is presented as finished.',
    flowLabel: 'Planned modules',
    flow: [
      {
        title: 'Sales tracking',
        sub: 'Planned',
        detail: 'Record what was sold each day so sales are visible without counting receipts by hand.',
      },
      {
        title: 'Inventory & stock',
        sub: 'Planned',
        detail: 'Track ingredient and product stock so shortages are noticed before they happen.',
      },
      {
        title: 'Customer credit (udhaar)',
        sub: 'Planned',
        detail: 'Keep a clear ledger of who owes what, replacing informal credit tracking.',
      },
      {
        title: 'Supplier payments',
        sub: 'Planned',
        detail: 'Track what is owed to suppliers and what has been paid.',
      },
      {
        title: 'Daily profit view',
        sub: 'Planned',
        detail: 'Bring sales, stock and payments together into one daily profit picture for the owner.',
      },
    ],
    contribution:
      'Problem definition and system design. [Update this as implementation begins — state what you have actually built.]',
    outcome:
      'No outcome is claimed yet. This is a concept and planned build, listed here to show how I approach real business problems.',
    screenshot: 'Mock-up or screenshot — [add when available]',
    roadmapTitle: 'Status',
    roadmap: [
      { label: 'Business problems identified', status: 'done' },
      { label: 'Sales tracking', status: 'planned' },
      { label: 'Inventory & stock management', status: 'planned' },
      { label: 'Customer credit (udhaar) ledger', status: 'planned' },
      { label: 'Supplier payments', status: 'planned' },
      { label: 'Daily profit dashboard', status: 'planned' },
    ],
  },
  {
    slug: 'linux-health-check',
    n: '03',
    title: 'Linux Health Check Automation',
    status: 'development',
    visual: 'health',
    summary:
      'An automation project that checks CPU, memory, disk and service health on Linux servers and produces automated reports.',
    tech: ['Linux', 'Bash', 'Python'],
    repo: '',
    objective: 'Replace manual “is this server okay?” checks with a repeatable, automated health report.',
    problem:
      'Verifying the basic health of a Linux server — CPU, memory, disk and services — is routine work that is easy to skip or do inconsistently when done by hand.',
    solution:
      'A scripted health check that gathers those signals and turns them into an automated report. The project is under development and no implementation is published yet; the scope below is the plan.',
    flowLabel: 'Planned design',
    flow: [
      {
        title: 'Trigger',
        sub: 'Scheduled or on demand',
        detail: 'The check runs on a schedule or when asked, so it does not depend on someone remembering.',
      },
      {
        title: 'Collect signals',
        sub: 'CPU · memory · disk · services',
        detail: 'Gather CPU usage, memory utilisation, disk usage and service status from the host.',
      },
      {
        title: 'Evaluate',
        sub: 'Flag what needs attention',
        detail: 'Compare the readings against sensible limits so problems stand out. [Thresholds to be decided]',
      },
      {
        title: 'Report',
        sub: 'Automated output',
        detail: 'Produce a readable report so the state of the system is clear without logging in.',
      },
    ],
    contribution: '[Update as the project progresses — state what is implemented and what is not.]',
    outcome: 'No outcome is claimed yet. The project is under development.',
    screenshot: 'Sample report output — [add when implemented]',
    roadmapTitle: 'Status',
    roadmap: [
      { label: 'CPU usage check', status: 'development' },
      { label: 'Memory utilisation check', status: 'development' },
      { label: 'Disk usage check', status: 'development' },
      { label: 'Service health check', status: 'development' },
      { label: 'Automated reports', status: 'planned' },
    ],
  },
  {
    slug: 'cloud-cicd-lab',
    n: '04',
    title: 'Cloud & CI/CD Deployment Lab',
    status: 'planned',
    visual: 'pipeline',
    summary:
      'A lab to practise the full path from a code push to a running deployment using Docker, GitHub Actions and AWS.',
    tech: ['Docker', 'GitHub Actions', 'AWS', 'CI/CD'],
    repo: '',
    objective:
      'Demonstrate deployment automation end to end, built budget-aware on free tiers wherever possible.',
    problem:
      'Releasing software by hand is slow and error-prone. Modern teams automate build, test and deployment so that every change follows the same repeatable path.',
    solution:
      'A hands-on lab that builds a container image with Docker, runs a GitHub Actions pipeline and deploys to AWS. This project is planned and not yet implemented, so it is labelled that way on purpose.',
    flowLabel: 'Planned pipeline',
    flow: [
      {
        title: 'Git push',
        sub: 'GitHub repository',
        detail: 'A change pushed to GitHub starts the automated process.',
      },
      {
        title: 'GitHub Actions',
        sub: 'CI workflow',
        detail: 'A workflow builds and checks the change automatically.',
      },
      {
        title: 'Docker image',
        sub: 'Containerised build',
        detail: 'The application is packaged as a Docker image so it runs the same everywhere.',
      },
      {
        title: 'Deploy to AWS',
        sub: 'Free-tier first',
        detail: 'The image is deployed to AWS. The aim is to stay within free-tier usage. [Service choice to be decided]',
      },
      {
        title: 'Verify',
        sub: 'Post-deploy check',
        detail: 'Confirm the deployment is healthy before calling it done.',
      },
    ],
    contribution: '[Update when work begins — state what has actually been built.]',
    outcome: 'No outcome is claimed yet. This is a planned lab.',
    screenshot: 'Pipeline run screenshot — [add when implemented]',
    roadmapTitle: 'Status',
    roadmap: [
      { label: 'Containerise a sample app with Docker', status: 'planned' },
      { label: 'GitHub Actions build workflow', status: 'planned' },
      { label: 'Automated deployment to AWS', status: 'planned' },
      { label: 'Post-deploy verification', status: 'planned' },
    ],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
