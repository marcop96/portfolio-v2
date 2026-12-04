// The machine that actually exists, read off it on 4 December 2026 with
// `docker ps`, `free`, `df`, `systemctl` and `psql`.
//
// Every figure here is dated on the page, on purpose. The box has no public
// listener, so nobody reading the site can check these live — which makes them a
// photograph, not a dashboard. The previous version of this file described a
// stack (Pi-hole, PocketBase, Grafana, Cloudflare Tunnels) that was planned and
// never deployed, and the page said "read off the machine" about all of it.

export const snapshot = "4 December 2026";

export const host = {
  // DMI chassis type 10: a notebook, not a mini PC.
  machine: "old Lenovo laptop",
  os: "Debian 13 (trixie)",
  kernel: "6.12",
  uptimeDays: 6,
  uptimeSince: "27 November",
};

export const metrics = [
  { label: "Uptime", value: "6", unit: "days" },
  { label: "Memory", value: "1.2", unit: "of 3.7 GB" },
  { label: "Disk", value: "11", unit: "of 105 GB" },
  { label: "Load, 1 min", value: "0.56", unit: "" },
  { label: "Containers", value: "2", unit: "healthy" },
];

// Where the two containers actually listen. One is loopback-only because only
// the host needs it; the other is on the LAN because a browser has to reach it.
export const containers = [
  {
    name: "homelab-db",
    image: "postgres:17-alpine",
    ports: "127.0.0.1:5432",
    up: "5 days",
  },
  {
    name: "job-hub-app",
    image: "job-hub:0.1.0",
    ports: "192.168.0.100:3001",
    up: "2 days",
  },
];

// `tailscale serve status` and the advertised subnet route. The tailnet's
// MagicDNS suffix is deliberately not on this page; it is a public site.
export const ingress = [
  { host: "laboratorio:3001", target: "192.168.0.100:3001", note: "tailnet only" },
  { host: "192.168.0.0/24", target: "the flat's LAN", note: "subnet route" },
  { host: "everything else", target: "nothing", note: "no public record" },
];

// `\dt` in the jobhub database. One database and one role per project; the
// table names are unprefixed because Postgres already namespaces per database.
export const tables = [
  { name: "jobs", rows: "328" },
  { name: "usage_logs", rows: "66" },
  { name: "scrape_runs", rows: "15" },
  { name: "tracks", rows: "3" },
  { name: "cvs", rows: "3" },
  { name: "settings", rows: "2" },
  { name: "schema_migrations", rows: "1" },
  { name: "prompts", rows: "0" },
];

// The eight dumps in /srv/backups/postgres/jobhub, with their real sizes. The
// small ones are from before the PocketBase import; the step from 23 KB to 385 KB
// on 30 November is the 315 rows arriving.
export const dumps = [
  { at: "28 Nov", size: "23 KB" },
  { at: "29 Nov", size: "23 KB" },
  { at: "30 Nov 03:00", size: "23 KB" },
  { at: "30 Nov 17:05", size: "385 KB" },
  { at: "1 Dec", size: "388 KB" },
  { at: "2 Dec", size: "398 KB" },
  { at: "3 Dec", size: "402 KB" },
  { at: "4 Dec", size: "406 KB" },
];

export const drill = {
  when: "1 December",
  result: "passed",
  detail: "both databases restored into scratch copies, 8 tables each",
};
