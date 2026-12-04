export const site = {
  name: "Marco Pianaroli",
  h1: "I'm the IT department.",
  role: "IT support & systems admin",
  city: "Berlin",
  email: "me@marcopianaroli.com",
  linkedin: "https://www.linkedin.com/in/marco-pianaroli96/",
  github: "https://github.com/marcop96",
  cv: "/cv/marco-pianaroli-cv.pdf",
  supporting:
    "Marco Pianaroli. Four years running all the IT at a 25-person company in Berlin: the laptops, the network, the tickets. And a homelab on a laptop nobody else wanted.",
  contactStatement:
    "Looking for IT support or sysadmin work in Berlin, or remote in the EU.",
  contactNote: "Berlin, answers within a day",
  contactQuestion: "Open to a conversation?",
};

export const letter = {
  paragraphs: [
    "I came into IT through the ticket queue, not a degree: first-level support in Buenos Aires in 2019, replacing hard drives and resetting passwords for people who had a deadline that afternoon.",
    "Since 2022 I've been the entire IT function at Okapi in Berlin: twenty-five people, something like twenty-five tickets a week, every laptop in the building, and the webmaster work on top of it. When something network-adjacent breaks, I'm the call.",
    "I'm after the job the ads call IT Support Specialist or System Administrator, and that the German listings call IT-Support or Systemadministrator. At a company of twenty-five, the honest description is all of it.",
    "Nobody asked me to build a homelab. I built it because I would rather understand what I am supporting than relay it to a vendor. It runs on an old laptop with Debian: one Postgres cluster holding a database and a role per project, one container per service with a memory cap and a healthcheck, nightly dumps that are validated before they are kept, and a monthly drill that restores one of them to prove it opens. No port forwarded, no public hostname — Tailscale, tailnet-only, or nothing.",
    "I am an Italian citizen. Hiring me in Germany needs no sponsorship and no paperwork.",
  ],
  // The one phrase in the letter that carries the marker colour.
  mark: "needs no sponsorship",
  // Swap for "studying for Network+" the day Marco is actually enrolled.
  nextStep:
    "Next step is a first certification: Network+ or Security+, and I am deciding which between them.",
  signOff: "Marco Pianaroli",
  signOffRole: "IT support & systems admin, Berlin",
  facts: [
    { label: "Based in", value: "Berlin, since 2021" },
    {
      label: "Languages",
      value: "Spanish native, English C2, German B1",
    },
    {
      label: "Right to work",
      value: "Italian citizen. No sponsorship, no paperwork.",
    },
  ],
};
