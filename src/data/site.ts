export const site = {
  name: 'Gati Varshney',
  url: 'https://gativarshney.github.io',
  title: 'Gati Varshney',
  description:
    'Gati Varshney is a final-year CS student and Google Summer of Code 2026 contributor with The Linux Foundation. Developer tools and data systems, measured honestly.',
  email: 'gativarshney01@gmail.com',
  location: 'Bengaluru, India · IST · open to relocation',
  updated: '2026-09-30',
  links: {
    github: 'https://github.com/gativarshney',
    linkedin: 'https://www.linkedin.com/in/gativarshney/',
    leetcode: 'https://leetcode.com/u/GatiVarshney/',
    medium: 'https://medium.com/@gativarshney',
    resume: `/resume.pdf?v=${__RESUME_VERSION__}`,
    source: 'https://github.com/gativarshney/gativarshney.github.io',
    gsocReport:
      'https://medium.com/@gativarshney/gsoc-2026-final-report-ai-driven-printer-compatibility-recommendation-portal-9283d6fe2a5c',
    gsocProject: 'https://summerofcode.withgoogle.com/programs/2026/projects/k0bZOR1y',
    commits: 'https://github.com/OpenPrinting/openprinting.github.io/commits?author=gativarshney',
    libcupsfiltersPrs: 'https://github.com/OpenPrinting/libcupsfilters/pulls?q=is%3Apr+author%3Agativarshney+is%3Amerged',
    reviewedPrs: 'https://github.com/OpenPrinting/openprinting.github.io/pulls?q=is%3Apr+reviewed-by%3Agativarshney+-author%3Agativarshney',
    hallOfFame: 'https://openprinting.github.io/hall-of-fame',
    openprintingSite: 'https://openprinting.github.io/',
    openprintingRepo: 'https://github.com/OpenPrinting/openprinting.github.io',
    cidxRepo: 'https://github.com/gativarshney/cidx',
    cidxPypi: 'https://pypi.org/project/cidx/',
    cidxSite: 'https://cidx.vercel.app',
    contributableApp: 'https://contributable.vercel.app',
    contributableRepo: 'https://github.com/gativarshney/contributable',
    wocVerify: 'https://verification.givemycertificate.com/v/74e4dfe9-cda1-4508-9b55-c815e35a3749',
  },
};

export const nav = [
  { label: 'Experience', href: '/work/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Open Source', href: '/open-source/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'About', href: '/about/' },
];

export type Evidence = { value: string; label: string };
export type Link = { label: string; href: string; external?: boolean; icon?: 'github' | 'linkedin' | 'medium' | 'pypi' };
export type VisualKind = 'cidx' | 'printers' | 'openprinting' | 'gsoc' | 'quinque' | 'aereo' | 'search' | 'raster' | 'contributable';
export type Tone = 'ok' | 'warn' | 'accent' | 'plain';

export type Entry = {
  slug: string;
  title: string;
  kicker: string;
  period: string;
  status?: { label: string; tone: Tone };
  tags: string[];
  summary: string;
  evidence: Evidence[];
  links: Link[];
  visual: VisualKind;
  href?: string;
};

const OP = 'https://github.com/OpenPrinting/openprinting.github.io/pull/';
const STAGING = 'https://github.com/rudra-iitm/openprinting.github.io/pull/';
const OPC = 'https://github.com/OpenPrinting/openprinting.github.io/commit/';
const LCF = 'https://github.com/OpenPrinting/libcupsfilters/pull/';
const PDFRIP = 'https://github.com/OpenPrinting/libpdfrip/pull/';

/* ------------------------------------------------------------------ */
/* Professional journey: the three milestones, in order                */
/* ------------------------------------------------------------------ */
export const milestones: Entry[] = [
  {
    slug: 'openprinting',
    title: 'OpenPrinting',
    kicker: 'Open Source Developer · The Linux Foundation',
    period: 'Nov 2025 – Present',
    status: { label: 'Hall of Fame', tone: 'accent' },
    tags: ['Next.js', 'TypeScript', 'static generation', 'CI', 'C'],
    summary:
      'The printing stack behind every Linux desktop. I rebuilt its website, shipped search with no server, and now fix its print libraries. The project lead brings me in for site work and review.',
    evidence: [
      { value: '30+', label: 'pull requests merged' },
      { value: '3', label: 'codebases' },
      { value: '0', label: 'search servers' },
    ],
    links: [
      { label: 'Open source', href: '/open-source/' },
      { label: 'Search case study', href: '/work/openprinting-search/' },
      { label: 'My commits in production', href: site.links.commits, external: true },
      { label: 'libcupsfilters case study', href: '/work/libcupsfilters-raster/' },
      { label: 'libcupsfilters PRs', href: site.links.libcupsfiltersPrs, external: true, icon: 'github' },
      { label: 'Hall of Fame', href: site.links.hallOfFame, external: true },
    ],
    visual: 'openprinting',
    href: '/open-source/',
  },
  {
    slug: 'gsoc-2026',
    title: 'Google Summer of Code 2026',
    kicker: 'Contributor · The Linux Foundation',
    period: 'May 25 – Aug 24, 2026',
    status: { label: 'Completed · merged upstream', tone: 'ok' },
    tags: ['engineered similarity pipeline', 'not a trained model', 'build-time', 'natural language'],
    summary:
      'Explainable “what else will work” recommendations across 6,657 printers, plus a natural-language assistant that never guesses. Computed at build time, all merged upstream.',
    evidence: [
      { value: '86.8% → 0%', label: 'scores saturating at 1.0' },
      { value: '6,657', label: 'printers indexed' },
      { value: '6 KB', label: 'per page, not 24 MB' },
    ],
    links: [
      { label: 'Case study', href: '/work/printer-recommendations/' },
      { label: 'Final report', href: site.links.gsocReport, external: true, icon: 'medium' },
      { label: 'Project page', href: site.links.gsocProject, external: true },
      { label: 'PR #224 · recommendations', href: `${OP}224`, external: true },
      { label: 'PR #230 · assistant', href: `${OP}230`, external: true },
      { label: 'PR #236 · recommendations docs', href: `${OP}236`, external: true },
      { label: 'PR #249 · assistant docs', href: `${OP}249`, external: true },
    ],
    visual: 'gsoc',
    href: '/work/printer-recommendations/',
  },
  {
    slug: 'quin-que',
    title: 'Quin Que',
    kicker: 'Software Engineer Intern · Quin Que · Remote',
    period: 'Sep 2026',
    status: { label: 'International internship', tone: 'accent' },
    tags: ['Remote', 'International', 'Rapilogi', 'warehouse reception management'],
    summary:
      'My first industry role: a remote internship with Quin Que, a Japanese company, on Rapilogi, a warehouse reception system. Private work, public outline only.',
    evidence: [],
    links: [
      { label: 'CEO’s recommendation', href: '/#recommendation' },
      { label: 'Certificate', href: '/about/#certificates' },
    ],
    visual: 'quinque',
  },
  {
    slug: 'aereo',
    title: 'Aereo',
    kicker: 'Software Engineer Intern · Aereo · Bengaluru',
    period: 'Nov 2026 – Present',
    status: { label: 'Current role', tone: 'accent' },
    tags: ['Bengaluru', 'On-site', 'drone and LiDAR data'],
    summary:
      'Where I work now. Aereo turns drone, LiDAR and survey data into site intelligence. Private work, public outline only.',
    evidence: [],
    links: [{ label: 'aereo.io', href: 'https://aereo.io/', external: true }],
    visual: 'aereo',
  },
];

/* ------------------------------------------------------------------ */
/* Projects: built on my own time, each with a case-study page         */
/* ------------------------------------------------------------------ */
export const projects: Entry[] = [
  {
    slug: 'contributable',
    title: 'Contributable',
    kicker: 'Personal project · open data and web app for open source newcomers',
    period: 'Oct 2026',
    status: { label: 'Live · refreshed through the day', tone: 'ok' },
    tags: ['TypeScript', 'Next.js 16', 'GitHub GraphQL', 'GitHub Actions', 'three.js', 'AGPL-3.0'],
    summary:
      'Find an open source project that answers newcomers. It measures how fast 1,600+ GSoC repositories reply to a first pull request, with every figure linked to its source.',
    evidence: [
      { value: '1,600+', label: 'repositories measured' },
      { value: '5K+', label: 'visitors since launch' },
      { value: '90K+', label: 'impressions on the launch post' },
    ],
    links: [
      { label: 'Case study', href: '/projects/contributable/' },
      { label: 'Open the app', href: site.links.contributableApp, external: true },
      { label: 'GSoC ranking', href: `${site.links.contributableApp}/gsoc`, external: true },
      { label: 'Repository', href: site.links.contributableRepo, external: true, icon: 'github' },
      { label: 'Launch post', href: 'https://www.linkedin.com/posts/gativarshney_contributable-ugcPost-7513287005661855744-y1lu/', external: true, icon: 'linkedin' },
    ],
    visual: 'contributable',
    href: '/projects/contributable/',
  },
  {
    slug: 'cidx',
    title: 'cidx',
    kicker: 'Personal project · developer tool',
    period: 'Jul – Sep 2026',
    status: { label: 'Alpha on PyPI', tone: 'accent' },
    tags: ['Python', 'tree-sitter', 'SQLite', 'MCP'],
    summary:
      'A zero-config local code index for AI coding agents. Five read-only tools answer “where is X defined, who uses Y” with locations, not file dumps.',
    evidence: [
      { value: '263', label: 'tests · 3 OS × 3 Python' },
      { value: '30.5 s', label: 'cold index of Django' },
      { value: '22.6 ms', label: 'p95 exact lookup' },
    ],
    links: [
      { label: 'Case study', href: '/projects/cidx/' },
      { label: 'Try it in the browser', href: '/projects/cidx/#try' },
      { label: 'Website', href: site.links.cidxSite, external: true },
      { label: 'Repository', href: site.links.cidxRepo, external: true, icon: 'github' },
      { label: 'PyPI', href: site.links.cidxPypi, external: true, icon: 'pypi' },
    ],
    visual: 'cidx',
    href: '/projects/cidx/',
  },
];

/* ------------------------------------------------------------------ */
/* Case studies of work done in a role (GSoC, OpenPrinting)            */
/* ------------------------------------------------------------------ */
export const workStudies: Entry[] = [
  {
    slug: 'printer-recommendations',
    title: 'Printer recommendations & assistant',
    kicker: 'Google Summer of Code 2026 · The Linux Foundation',
    period: 'May – Aug 2026',
    status: { label: 'Merged upstream · live', tone: 'ok' },
    tags: ['TypeScript', 'Next.js static', 'build-time pipeline'],
    summary:
      'Explainable recommendations across 6,657 printers, plus a deterministic assistant. Built at build time: the browser loads 6 KB, not 24 MB.',
    evidence: [
      { value: '86.8% → 0%', label: 'scores saturating at 1.0' },
      { value: '0.078 → 0.851', label: 'evidence-to-score correlation' },
      { value: '1,470 → 0', label: 'misleading explanations' },
    ],
    links: [
      { label: 'Case study', href: '/work/printer-recommendations/' },
      { label: 'Final report', href: site.links.gsocReport, external: true, icon: 'medium' },
      { label: 'PR #224 · recommendations', href: `${OP}224`, external: true },
      { label: 'PR #230 · assistant', href: `${OP}230`, external: true },
      { label: 'PR #236 · recommendations docs', href: `${OP}236`, external: true },
      { label: 'PR #249 · assistant docs', href: `${OP}249`, external: true },
    ],
    visual: 'printers',
    href: '/work/printer-recommendations/',
  },
  {
    slug: 'openprinting-search',
    title: 'OpenPrinting site search',
    kicker: 'Winter of Code 5.0 · OpenPrinting · in production',
    period: 'Mar 2026',
    status: { label: 'Live in production', tone: 'ok' },
    tags: ['TypeScript', 'unified / remark', 'MiniSearch', 'static export'],
    summary:
      'Site-wide search with no backend: a build step indexes every post and the browser answers queries locally. Live on openprinting.github.io.',
    evidence: [
      { value: '263', label: 'documents in the live index' },
      { value: '0', label: 'search servers' },
      { value: '2', label: 'PRs, both in production' },
    ],
    links: [
      { label: 'Case study', href: '/work/openprinting-search/' },
      { label: 'Try it live', href: site.links.openprintingSite, external: true },
      { label: 'PR #18', href: `${STAGING}18`, external: true },
      { label: 'PR #22', href: `${STAGING}22`, external: true },
    ],
    visual: 'search',
    href: '/work/openprinting-search/',
  },
  {
    slug: 'libcupsfilters-raster',
    title: 'Raster headers in libcupsfilters',
    kicker: 'OpenPrinting · libcupsfilters · C',
    period: 'Dec 2026',
    status: { label: 'Merged upstream', tone: 'ok' },
    tags: ['C', 'CUPS filters', 'PWG and Apple Raster', 'Ghostscript'],
    summary:
      'A printer rejected every job because a file header said it had 0 pages. I fixed that in the C library CUPS prints with, then found four more bugs in the filters beside it.',
    evidence: [
      { value: '0 → 2', label: 'page count in the header' },
      { value: '5', label: 'pull requests merged' },
      { value: '+79', label: 'lines of C, one bug per PR' },
    ],
    links: [
      { label: 'Case study', href: '/work/libcupsfilters-raster/' },
      { label: 'Issue #435', href: 'https://github.com/OpenPrinting/libcupsfilters/issues/435', external: true },
      { label: 'PR #439', href: `${LCF}439`, external: true },
      { label: 'PR #442', href: `${LCF}442`, external: true },
      { label: 'PR #443', href: `${LCF}443`, external: true },
      { label: 'PR #444', href: `${LCF}444`, external: true },
      { label: 'PR #566', href: `${LCF}566`, external: true },
    ],
    visual: 'raster',
    href: '/work/libcupsfilters-raster/',
  },
];

/* every case study, for the palette and the page-transition labels */
export const studies: Entry[] = [...projects, ...workStudies];

/* ------------------------------------------------------------------ */
/* Pull requests, by organisation, then by what they built. To add a   */
/* new organisation: add its repo to PR['repo'] and repoNames, then a   */
/* group with `org`. Groups without `org` belong to OpenPrinting.       */
/* ------------------------------------------------------------------ */
export type PR = { n: number; title: string; href: string; state: 'merged' | 'open' | 'reviewed'; repo: 'production' | 'staging' | 'libcupsfilters' | 'libpdfrip' | 'adk-python' | 'gbench' };
export const repoNames: Record<PR['repo'], string> = {
  production: 'OpenPrinting/openprinting.github.io',
  staging: 'staging → production',
  libcupsfilters: 'OpenPrinting/libcupsfilters',
  libpdfrip: 'OpenPrinting/libpdfrip',
  'adk-python': 'google/adk-python',
  gbench: 'google-deepmind/gbench',
};
export const prGroups: { org?: string; area: string; when: string; note: string; prs: PR[]; gsoc?: boolean; link?: { l: string; h: string }; shot?: 'search' | 'home' }[] = [
  {
    area: 'Author system',
    when: 'Nov 2025',
    note: 'Reusable author cards on every post.',
    prs: [
      { n: 5, title: 'Introduce reusable AuthorCard component', href: `${STAGING}5`, state: 'merged', repo: 'staging' },
      { n: 8, title: 'Add reusable AuthorCard component and fix linting issues', href: `${STAGING}8`, state: 'merged', repo: 'staging' },
      { n: 9, title: 'Integrate AuthorCard into news post layout', href: `${STAGING}9`, state: 'merged', repo: 'staging' },
    ],
  },
  {
    area: 'Content migration',
    when: 'Dec 2025 – Mar 2026',
    note: '200+ Jekyll posts moved to Next.js, old links kept.',
    prs: [
      { n: 11, title: 'Migrate all posts from old Jekyll site into Next.js setup', href: `${STAGING}11`, state: 'merged', repo: 'staging' },
      { n: 20, title: 'Add automatic redirect support for previous slugs', href: `${STAGING}20`, state: 'merged', repo: 'staging' },
      { n: 21, title: 'Display post publication date on article pages', href: `${STAGING}21`, state: 'merged', repo: 'staging' },
    ],
  },
  {
    area: 'Site search',
    when: 'Mar 2026',
    shot: 'search',
    note: 'Build-time index, no search server.',
    prs: [
      { n: 18, title: 'Implement build-time indexed client-side search system', href: `${STAGING}18`, state: 'merged', repo: 'staging' },
      { n: 22, title: 'Include generated search index for GitHub Pages deployment', href: `${STAGING}22`, state: 'merged', repo: 'staging' },
    ],
  },
  {
    area: 'Homepage and theme',
    when: 'Mar 2026',
    shot: 'home',
    note: 'Rebuilt homepage and light-theme fixes.',
    prs: [
      { n: 13, title: 'Make homepage fully functional and align with current OpenPrinting site', href: `${STAGING}13`, state: 'merged', repo: 'staging' },
      { n: 51, title: 'Update author avatars in blog post author boxes', href: `${STAGING}51`, state: 'merged', repo: 'staging' },
      { n: 52, title: 'Add author avatars to front page news boxes', href: `${STAGING}52`, state: 'merged', repo: 'staging' },
      { n: 53, title: 'Improve hero banner appearance in light theme', href: `${STAGING}53`, state: 'merged', repo: 'staging' },
      { n: 58, title: 'Complete and finalize GSoD page with content, routes, and components', href: `${STAGING}58`, state: 'merged', repo: 'staging' },
    ],
  },
  {
    area: 'Trailing-slash root cause',
    when: 'Aug 2026',
    note: 'Production 404s traced to a deploy-time config.',
    prs: [{ n: 231, title: 'Support trailing-slash URLs (fixes #207)', href: `${OP}231`, state: 'merged', repo: 'production' }],
  },
  {
    area: 'Google Summer of Code 2026',
    when: 'Aug – Oct 2026',
    note: 'Recommendations, assistant and docs. All merged.',
    gsoc: true,
    link: { l: 'Case study →', h: '/work/printer-recommendations/' },
    prs: [
      { n: 224, title: 'Printer compatibility recommendations for the Foomatic directory', href: `${OP}224`, state: 'merged', repo: 'production' },
      { n: 230, title: 'Add a site-wide natural-language printer assistant', href: `${OP}230`, state: 'merged', repo: 'production' },
      { n: 236, title: 'Document printer compatibility recommendations for the Foomatic directory', href: `${OP}236`, state: 'merged', repo: 'production' },
      { n: 249, title: 'Document the site-wide printer assistant', href: `${OP}249`, state: 'merged', repo: 'production' },
    ],
  },
  {
    area: 'libcupsfilters, in C',
    when: 'Dec 2026',
    note: 'Correct page counts, copies and error reporting in raster print jobs.',
    link: { l: 'Case study →', h: '/work/libcupsfilters-raster/' },
    prs: [
      { n: 439, title: 'ghostscript: Set page count in PWG/Apple Raster header with PPD', href: `${LCF}439`, state: 'merged', repo: 'libcupsfilters' },
      { n: 442, title: 'pdftoraster, pclmtoraster: Set page count in PWG/Apple Raster header', href: `${LCF}442`, state: 'merged', repo: 'libcupsfilters' },
      { n: 443, title: 'pclmtoraster: Initialize filter data before use', href: `${LCF}443`, state: 'merged', repo: 'libcupsfilters' },
      { n: 444, title: 'pdftoraster: Read pdftopdf comments from the temporary file', href: `${LCF}444`, state: 'merged', repo: 'libcupsfilters' },
      { n: 566, title: 'pdftoraster: Return an error when pdftoppm fails', href: `${LCF}566`, state: 'merged', repo: 'libcupsfilters' },
    ],
  },
  {
    area: 'libpdfrip, PDF rendering',
    when: 'Dec 2026',
    note: 'Page resources, colours, transparency and line styles in the PDF renderer, plus a CI check that compares its pages with Poppler.',
    prs: [
      { n: 6, title: 'Follow indirect and inherited page Resources', href: `${PDFRIP}6`, state: 'merged', repo: 'libpdfrip' },
      { n: 9, title: 'Apply ExtGState ca, CA and LW values', href: `${PDFRIP}9`, state: 'merged', repo: 'libpdfrip' },
      { n: 10, title: 'Add the d, J, j and M operators', href: `${PDFRIP}10`, state: 'merged', repo: 'libpdfrip' },
      { n: 11, title: 'Add a generator for sample PDFs with a plain text source', href: `${PDFRIP}11`, state: 'merged', repo: 'libpdfrip' },
      { n: 14, title: 'Add the sc, SC, scn and SCN color operators', href: `${PDFRIP}14`, state: 'merged', repo: 'libpdfrip' },
      { n: 19, title: 'Add an output quality check against Poppler, with CI', href: `${PDFRIP}19`, state: 'merged', repo: 'libpdfrip' },
      { n: 21, title: 'Update the list of known failures after #14', href: `${PDFRIP}21`, state: 'merged', repo: 'libpdfrip' },
    ],
  },
  {
    area: 'Reviews for other contributors',
    when: 'Nov – Dec 2026',
    note: 'Reviewed before merge, on the website and in libcupsfilters. All three merged.',
    prs: [
      { n: 331, title: 'pdftopdf: keep the page size of pages flattened for annotations', href: `${LCF}331`, state: 'reviewed', repo: 'libcupsfilters' },
      { n: 260, title: 'Sponsors: data-driven tiers and sponsors', href: `${OP}260`, state: 'reviewed', repo: 'production' },
      { n: 266, title: 'Sponsors: keep payment amounts out of the published pages', href: `${OP}266`, state: 'reviewed', repo: 'production' },
    ],
  },
  {
    org: 'Google',
    area: 'Agent Development Kit, in Python',
    when: 'Jan 2027',
    note: 'A mistyped config path could turn a failing agent eval into a passing one. This makes it an error.',
    prs: [
      { n: 9166, title: 'fix(eval): reject a missing --config_file_path', href: 'https://github.com/google/adk-python/pull/9166', state: 'open', repo: 'adk-python' },
    ],
  },
  {
    org: 'Google DeepMind',
    area: 'gbench, benchmarks for Gemma',
    when: 'Jan 2027',
    note: 'A wrong number could score as correct: −5 passed when the answer was 5. This makes it fail.',
    prs: [
      { n: 357, title: 'fix(custom_jsonl): stop a number gold from passing inside another number', href: 'https://github.com/google-deepmind/gbench/pull/357', state: 'open', repo: 'gbench' },
    ],
  },
];

/* the same groups, one entry per organisation, in order of appearance */
export const prOrgs = [...new Set(prGroups.map((g) => g.org ?? 'OpenPrinting'))].map((name) => {
  const groups = prGroups.filter((g) => (g.org ?? 'OpenPrinting') === name);
  const open = groups.flatMap((g) => g.prs).filter((p) => p.state === 'open').length;
  return { name, id: `prs-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, groups, status: name === 'OpenPrinting' ? '30+ merged' : open ? `${open} in review` : 'merged' };
});

export const journey = [
  {
    year: '2023',
    title: 'JSS Academy of Technical Education, Noida',
    body: 'B.Tech in Computer Science (Data Science). Started competitive programming; would end up a LeetCode Knight.',
    lesson: 'Hard problems for their own sake.',
  },
  {
    year: '2025',
    title: 'First production code',
    body: 'Joined the OpenPrinting website rebuild: author system, then 200+ posts migrated from Jekyll to Next.js.',
    lesson: 'Maintainer review changes how you write.',
  },
  {
    year: '2026',
    title: 'Winter of Code · GSoC',
    body: 'Top 20 of 2800+ in Winter of Code 5.0. Shipped OpenPrinting’s build-time search, then spent the summer on Google Summer of Code.',
    lesson: 'Do the expensive work before deploy.',
  },
  {
    year: 'Sep 2026',
    title: 'Quin Que, and what’s next',
    body: 'Software Engineer Intern at Quin Que, working remotely. Building new projects worth putting on this page. Graduating 2027, open to relocation.',
    lesson: 'Publish the losses too.',
  },
];

/* ------------------------------------------------------------------ */
/* Writing                                                             */
/* ------------------------------------------------------------------ */
export const articles = [
  {
    title: 'GSoC 2026 Final Report: AI-Driven Printer Compatibility & Recommendation Portal',
    href: site.links.gsocReport,
    date: '2026-08-22',
    dateLabel: '22 Aug 2026',
    source: 'Medium',
    cover: 'gsoc',
    alt: 'The GSoC 2026 final report as published on Medium',
    description:
      'How the recommendation pipeline over OpenPrinting’s Foomatic database was built at build time for a static site, why the first scoring model was wrong (86.8% of scores saturating at 1.0) and what replaced it, and the deterministic assistant that answers “unknown” instead of guessing.',
  },
  {
    title: 'I Measured How Open-Source Projects Treat Newcomers. Here’s What I Found.',
    href: 'https://medium.com/@gativarshney/i-measured-how-open-source-projects-treat-newcomers-heres-what-i-found-2003428f1434',
    date: '2026-12-24',
    dateLabel: '24 Dec 2026',
    source: 'Medium',
    cover: 'newcomers',
    alt: 'Cover of the article on how open source projects treat newcomers, as published on Medium',
    description:
      'What Contributable’s data says: 87,554 outside pull requests across 1,606 GSoC repositories. The typical wait for a human reply is 50 hours, and one project in four takes more than a week.',
  },
] as const;
export const featuredArticle = articles[0];

export const writing: { slug: string; title: string; subtitle: string; date: string; tag: string; minutes: number }[] = [];

/* ------------------------------------------------------------------ */
/* Recommendations: quoted verbatim from LinkedIn, newest first        */
/* ------------------------------------------------------------------ */
export type Recommendation = {
  author: string;
  role: string;
  relation: string;
  date: string;
  dateLabel: string;
  photo?: string; // file name in src/assets/people, without extension
  pull: [before: string, emphasis: string, after: string]; // one sentence of the body
  body: string[];
};

export const recommendations: Recommendation[] = [
  {
    author: 'Takumi Yabe',
    role: 'CEO, Quin Que Inc.',
    relation: 'Managed Gati directly',
    date: '2026-10-02',
    dateLabel: '2 Oct 2026',
    photo: 'takumi-yabe',
    pull: ['Gati-san is ', 'an exceptionally talented engineer', ', and we look forward to seeing what she accomplishes in the future.'],
    body: [
      'Gati-san participated in our internship program for one month in September 2026.',
      'Demonstrated strong full-stack development skills by independently implementing six administrative console screens with API integration across frontend and backend. Quickly adapted to the unfamiliar task of building a new admin console and delivered the implementation efficiently. Showed a solid understanding of cross-cutting design concerns, including consistent error responses and Row-Level Security (RLS) to prevent unauthorized cross-tenant access. Accurately diagnosed complex issues, including side-effect-related bugs in DoneScreen and crashes in the React Native environment, and resolved them effectively. Responded carefully to pull request review feedback and maintained comprehensive tests to ensure implementation quality. Took ownership of a broad range of responsibilities, including console development, onboarding a second tenant, and preparing demo procedures and materials. Improved usability through thoughtful input validation and proactively fixed numerous minor bugs alongside feature development. Although less active in posting issues, consistently provided clear pull request descriptions and commit messages that communicated implementation details effectively. Worked reliably under Shruti\'s guidance and demonstrated initiative by identifying and fixing issues beyond assigned tasks, including SSE reconnection problems and status-name persistence. Also handled final polishing tasks with care, contributing to a stable, maintainable, and user-friendly application. Overall, demonstrated technical adaptability, strong problem-solving skills, accountability, and a consistent commitment to quality.',
      'Gati-san is an exceptionally talented engineer, and we look forward to seeing what she accomplishes in the future.',
    ],
  },
  {
    author: 'Rudra Pratap Singh',
    role: 'Software Engineer at Google',
    relation: 'GSoC mentor · The Linux Foundation',
    date: '2026-07-16',
    dateLabel: '16 Jul 2026',
    photo: 'rudra-pratap-singh',
    pull: ['Gati has the qualities that make a strong software engineer: ', 'a growth mindset, technical aptitude, and the determination to continuously improve.', ''],
    body: [
      'I had the pleasure of mentoring Gati during Google Summer of Code, where she contributed to the OpenPrinting website. From the outset, she impressed me with her curiosity, focus, and eagerness to learn. She consistently approached challenges with a thoughtful mindset, quickly grasped new concepts, and steadily improved through feedback.',
      'What I appreciated most was her ability to translate guidance into action. She was proactive in asking the right questions, receptive to suggestions, and committed to delivering high-quality contributions. Her discipline and persistence allowed her to navigate the complexities of open source development while maintaining a collaborative and professional attitude.',
      'Gati has the qualities that make a strong software engineer: a growth mindset, technical aptitude, and the determination to continuously improve. I’m confident she will continue to thrive in her career and make valuable contributions to any team she joins. I wholeheartedly recommend her and look forward to following her future accomplishments.',
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Hero strip                                                          */
/* ------------------------------------------------------------------ */
export const record = [
  { k: 'Summer 2026', v: 'Google Summer of Code · The Linux Foundation', m: 'printer recommendations + NL assistant · merged upstream', logos: ['gsoc', 'lf'] },
  { k: 'Nov 2026 – Present · Bengaluru', v: 'Software Engineer Intern · Aereo', m: 'drone and LiDAR data · current role', logos: ['aereo'] },
  { k: 'Sep 2026 · International · Remote', v: 'Software Engineer Intern · Quin Que', m: 'Rapilogi · warehouse reception management', logos: ['qq'] },
  { k: 'Nov 2025 – Present', v: 'Open Source Developer · OpenPrinting', m: '30+ pull requests merged · Hall of Fame', logos: ['op'] },
];
