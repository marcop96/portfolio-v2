export type ToolGroup = {
  label: string;
  rows: { name: string; where: string }[];
};

export const tools: ToolGroup[] = [
  {
    label: "Systems",
    rows: [
      { name: "Windows", where: "every desk at Okapi" },
      { name: "Linux (Ubuntu, Debian)", where: "the homelab server" },
      { name: "macOS", where: "the office endpoints that have it" },
      { name: "Microsoft 365", where: "Teams, Outlook, Exchange" },
      { name: "Entra ID", where: "device onboarding and access" },
      { name: "Active Directory", where: "accounts, groups, permissions" },
      { name: "Hardware repair and build", where: "component level, in house" },
    ],
  },
  {
    label: "Network",
    rows: [
      { name: "DNS and DHCP", where: "the thing I am called about most" },
      { name: "Tailscale", where: "tailnet-only access, subnet router" },
      { name: "LAN diagnostics", where: "office and flat" },
    ],
  },
  {
    label: "Containers",
    rows: [
      { name: "Docker", where: "every service on this page" },
      { name: "Docker Compose", where: "one file per stack, in the repo" },
      { name: "Volumes and restart policies", where: "so it survives a reboot" },
      { name: "PostgreSQL", where: "one cluster, one database and role per project" },
      { name: "pg_dump and restore drills", where: "nightly, validated, rehearsed" },
      { name: "Debian", where: "the laptop in the corner" },
    ],
  },
  {
    label: "Support",
    rows: [
      { name: "ServiceDesk Plus", where: "Compañía Urbana, 2019" },
      { name: "TeamViewer", where: "remote support" },
      { name: "AnyDesk", where: "the times TeamViewer would not start" },
      { name: "Remote triage", where: "mostly over the phone" },
      { name: "User onboarding", where: "25 people, and everyone since" },
    ],
  },
  {
    label: "Build",
    rows: [
      { name: "Bash", where: "the glue" },
      { name: "Python", where: "scrapers and one-off scripts" },
      { name: "TypeScript", where: "Job-Hub" },
      { name: "Vue", where: "the front ends" },
      { name: "Git", where: "everything, this page included" },
      { name: "systemd timers", where: "the jobs that must not be forgotten" },
    ],
  },
];
