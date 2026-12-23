/**
 * Long-form case-study content. Every number here traces to a linked source.
 * Sources: cidx README, ARCHITECTURE.md, DECISIONS.md, CHANGELOG.md, docs/verification.md;
 * GSoC 2026 final report on Medium; OpenPrinting PRs #224, #230, #236, #249; libcupsfilters issue #435 and PRs #439, #442, #443, #444, #566;
 * the Contributable README and source.
 */
export type Row = { claim: string; value: string; context: string; source: { label: string; href: string } };
export type Block = { title: string; body: string };

export type CaseStudy = {
  slug: string;
  problem: string[];
  pipeline: { title: string; steps: string[]; note?: string };
  evidence: Row[];
  decisions: Block[];
  wentWrong: Block[];
  limitations: string[];
  next: string[];
  lastVerified: string;
};

const CIDX = 'https://github.com/gativarshney/cidx';
const RI = 'https://github.com/gativarshney/contributable';
const APP = 'https://contributable.vercel.app';
const OP = 'https://github.com/OpenPrinting/openprinting.github.io/pull/';
const REPORT = 'https://medium.com/@gativarshney/gsoc-2026-final-report-ai-driven-printer-compatibility-recommendation-portal-9283d6fe2a5c';
const STAGING = 'https://github.com/rudra-iitm/openprinting.github.io/pull/';
const OPC = 'https://github.com/OpenPrinting/openprinting.github.io/commit/';
const LCF = 'https://github.com/OpenPrinting/libcupsfilters/pull/';

export const caseStudies: Record<string, CaseStudy> = {
  cidx: {
    slug: 'cidx',
    problem: [
      'Most coding agents find code by grepping and reading files. It works, but on a large repository it burns tokens on files that never end up mattering, and the agent still has to guess which of five matches is the definition.',
      'cidx parses a repository into a symbol and reference index, keeps it fresh within milliseconds of a save, and answers over MCP with locations and signatures rather than file contents. Zero-config means exactly that: no API keys, no vector database, no Docker, no accounts. One SQLite file, stored outside the repository, and five tools that can only read.',
    ],
    pipeline: {
      title: 'From a saved file to an answer',
      steps: [
        'A watcher debounces and coalesces file events; a cold indexer does the first full walk, honouring .gitignore through git plus a fixed skip-list of build and dependency directories.',
        'The incremental engine hashes the file, parses it with tree-sitter (error-tolerant, so half-written files still index), and replaces its rows in one SQLite transaction.',
        'References are resolved by a cascade: same-file scope, then explicit imports followed to their source, then a unique global name. Each reference carries a confidence tag: exact, import, or name-only.',
        'The store is stdlib SQLite in WAL mode with an FTS5 table for fuzzy symbol search, keyed by a hash of the repository path so nothing is ever written inside the repo.',
        'A query layer ranks results (match tier, kind, popularity, locality, recency), fits the answer into roughly 700 tokens with truncation markers and a freshness stamp, and recommends grep on a miss.',
        'Two consumers call the same library: the CLI, and an MCP server over stdio exposing search_symbols, find_definition, find_references, outline_file and repo_map.',
      ],
      note: 'Neither the CLI nor the MCP server contains logic of its own.',
    },
    evidence: [
      { claim: 'Incremental index equals a cold rebuild', value: 'property suite + crash injection', context: 'Hypothesis drives random edit, delete and rename storms; snapshots compared as multisets', source: { label: 'tests/convergence', href: `${CIDX}/tree/main/tests/convergence` } },
      { claim: 'Test suite', value: '263 tests', context: 'Ubuntu, macOS, Windows × Python 3.11, 3.12, 3.13', source: { label: 'CI workflow', href: `${CIDX}/actions/workflows/ci.yml` } },
      { claim: 'Cold index of Django', value: '30.5 s', context: '3,043 files · 76,166 symbols · 206,801 references · warm file cache; 67.8–97.2 s with a cold cache', source: { label: 'docs/verification.md', href: `${CIDX}/blob/main/docs/verification.md` } },
      { claim: 'Exact lookups', value: '22.6 ms · 27.0 ms', context: 'p95 for find_definition and find_references on Django, 60 samples each', source: { label: 'docs/verification.md', href: `${CIDX}/blob/main/docs/verification.md` } },
      { claim: 'Save to queryable', value: '0.33 s · 1.8 s', context: 'isolated save, then p50 for back-to-back saves on Django; the whole-index re-resolution dominates at that size', source: { label: 'docs/verification.md', href: `${CIDX}/blob/main/docs/verification.md` } },
      { claim: 'Same index on Linux and Windows', value: 'fingerprint match', context: 'a pinned Django revision indexed on both, digests compared in CI', source: { label: 'cross-platform workflow', href: `${CIDX}/blob/main/.github/workflows/cross-platform-django.yml` } },
      { claim: 'Published', value: 'alpha on PyPI', context: 'Apache-2.0; 16 dated architecture decision records; a changelog in Keep a Changelog format', source: { label: 'pypi.org/project/cidx', href: 'https://pypi.org/project/cidx/' } },
    ],
    decisions: [
      { title: 'No embeddings in v1 (ADR-007)', body: 'Retrieval works on names, references and file structure. A vector index would add a model dependency, non-determinism and a setup step, and the questions agents actually ask (“where is X defined”, “who uses Y”) do not need it. Consequence: conceptual search is out of scope and is stated as such.' },
      { title: 'Stdlib SQLite, index outside the repository (ADR-003)', body: 'One database file per repository under the user’s cache directory, WAL mode so the watcher thread writes while the MCP thread reads, FTS5 for fuzzy search. No daemon, no service, and nothing written into a project that a user did not ask for.' },
      { title: 'The convergence invariant is a release gate (ADR-008)', body: 'The incremental index must equal what a cold rebuild would produce, including reference resolutions, after any sequence of edits, deletes and renames. A property-based suite proves it, a crash-injection test shows the index can never be half-written, and cidx check lets a user prove it on their own machine.' },
      { title: 'Five read-only tools over stdio (ADR-006)', body: 'Read-only by design: a hostile file in a repository has no blast radius because there is nothing it can make cidx write or execute. Stdio keeps the setup to one line in an MCP client config.' },
      { title: 'Benchmark rules written before the first run (ADR-005, ADR-013)', body: 'The evaluation harness ships in the repository with honesty rules fixed in advance: raw JSONL logs published with every result, every number recomputable from the logs alone, losses shown at the same prominence as wins, and a dev/holdout task split that is never tuned against.' },
    ],
    wentWrong: [
      { title: 'The cold start was O(n²)', body: 'cidx serve on a repository with no index built it through the watcher’s reconciliation sweep, which recomputed whole-index resolution and spawned git check-ignore once per file. Django had not finished after 400 seconds, and a doubling test showed 3.8× time per 2× files. Batching the whole-index work to the end of the sweep brought the same cold start to about two minutes (ADR-015).' },
      { title: 'Three foreign-key columns had no index', body: 'Replacing one file’s rows scanned the whole symbols and refs tables. On Django a re-index ran past 11 minutes and every single-file save paid a 360 ms scan. Three indexes took the re-index to 46 seconds and the per-file delete from 361 ms to 1.7 ms (ADR-016).' },
      { title: 'A write-lock race that bypassed the busy timeout', body: 'Write transactions used a deferred BEGIN and read before writing, so a second connection committing in between failed at once with SQLITE_BUSY_SNAPSHOT. Seen on CI as the watcher’s consumer thread dying during its first sweep. Every mutation now begins IMMEDIATE, and an unhandled exception in the watcher thread is logged instead of killing it silently.' },
      { title: 'The convergence check had a blind spot', body: 'It compared row sets, so an index missing one of several identical rows still passed. Minified JavaScript yields distinct functions with identical rows; Django’s vendored select2 has eleven. Snapshots are now multisets, so counts must match too.' },
      { title: 'ESM import specifiers never resolved', body: 'TypeScript and ESM imports that carry an emitted extension (./core.js, as NodeNext requires) built candidates from the specifier verbatim, so on zod 0 of 53,535 references carried the import confidence. Such specifiers now map to the TypeScript source.' },
    ],
    limitations: [
      'TypeScript type-level declarations (interface, type, enum) are not indexed in v1; value-level code is.',
      'CommonJS exports are not tracked as bindings; require() calls do appear as references.',
      'No semantic or conceptual search, by design.',
      'Namespace imports (import * as core) are not followed; core.thing() resolves by unique global name at best.',
      'There is no type checker. Confidence tags say how a reference was resolved; they do not promise precision.',
      'After a save, freshness cost grows with the repository: the saved file’s rows land in about 0.3 s, but references are re-resolved across the whole index, about 1.5 s on Django.',
      'Ranked search and the repository map scan: about 135 ms p95 on Django, over the 50 ms target at that scale.',
    ],
    next: [
      'Incremental reference resolution, so save latency stops scaling with repository size.',
      'Type-level TypeScript symbols, which the limitations list makes the most-requested gap.',
      'Publishing a first benchmark run under the methodology already in the repository.',
    ],
    lastVerified: '2026-09-16',
  },

  contributable: {
    slug: 'contributable',
    problem: [
      'New contributors pick the most famous project, open a pull request, and wait. Research on newcomer onboarding keeps finding the same two obstacles: nobody replies, and it is hard to find a task that is not already taken. Stars say nothing about either.',
      'Contributable measures both and lets you search by them. It indexes the repositories of every Google Summer of Code organisation from 2024 to 2026, measures how each one treats people outside its core team, and publishes the result as a website, an open dataset and an API. Any other public repository can be checked on the spot.',
      'It started as a single-repository report and grew in four days into an index: a scheduled pipeline, fifteen pages, a public API, README badges and Atom feeds.',
    ],
    pipeline: {
      title: 'From the GSoC programme list to a page that never waits on GitHub',
      steps: [
        'The universe: the organisations of every GSoC year from 2024 to 2026, mapped to their GitHub accounts. Umbrella organisations whose work lives elsewhere are mapped by hand, and those that cannot be mapped are listed as not measured rather than ranked last.',
        'Discovery picks up to 12 of each organisation’s most starred repositories that are not forks, archives or mirrors, were pushed in the last 180 days and have at least 5 pull requests.',
        'A scheduled job in GitHub Actions starts four times an hour. It reads the GitHub GraphQL API with the token Actions provides, spends that hour’s allowance on the stalest repositories, and stops before the limit. A first read fetches a year of pull requests and issues; later reads fetch only what changed.',
        'Pure functions turn that into figures for pull requests from outside contributors: the merge rate, the first reply time estimated with Kaplan-Meier so unanswered pull requests count as still waiting, time to merge, starter issue states, reply hours and a four-week trend. Bots are removed by account type, name and behaviour.',
        'The job commits everything to a data branch as one snapshot, published under CC BY 4.0. Author names are stored only as one-way hashes.',
        'The Next.js site on Vercel reads those files through the framework’s fetch cache, so a page view never calls GitHub and never waits on it. The same data serves Explore, the GSoC ranking, repository pages, the issue finder, matching, comparison, the API, README badges and Atom feeds.',
      ],
      note: 'No blended score. Every ranking states its rule on the page.',
    },
    evidence: [
      { claim: 'Launch week', value: '1,422 visitors · 5,960 page views', context: 'first seven days on Vercel Web Analytics, 4–11 Oct 2026; peak of 536 visitors on 8 Oct, the day after the launch post', source: { label: 'launch post', href: 'https://www.linkedin.com/posts/gativarshney_contributable-ugcPost-7513287005661855744-y1lu/' } },
      { claim: 'Visitors to date', value: '2.5K+ visitors · 11K+ page views', context: 'Vercel Web Analytics since launch on 4 Oct 2026; about 100 visitors a day once the launch peak passed', source: { label: 'live app', href: APP } },
      { claim: 'Launch post', value: '87K+ impressions', context: '330+ reactions and 35+ comments on the LinkedIn announcement, as of 15 Oct 2026', source: { label: 'LinkedIn', href: 'https://www.linkedin.com/posts/gativarshney_contributable-ugcPost-7513287005661855744-y1lu/' } },
      { claim: 'Index size', value: '1,575 repositories', context: '253 GSoC organisations from 2024 to 2026, 111 languages; live status on 2026-10-04', source: { label: 'live status API', href: `${APP}/api/v1/status` } },
      { claim: 'Freshness', value: 'sweep 4× an hour', context: 'every indexed repository was refreshed within two days on 2026-10-04; each run spends one hour’s allowance, stalest first', source: { label: 'status page', href: `${APP}/status` } },
      { claim: 'Test suite', value: '210 tests · 12 files', context: 'survival estimate, merge and reply metrics, starter issue states, trends, the explore query, the GSoC ranking rule, matching and discovery; passing from a fresh clone on 2026-10-04', source: { label: 'README · testing', href: `${RI}#testing` } },
      { claim: 'Reply-time estimate', value: 'Kaplan-Meier', context: 'a pull request nobody answered stays in the estimate as still waiting, so ignoring people makes the figure worse instead of dropping out', source: { label: 'methodology', href: `${APP}/methodology` } },
      { claim: 'Sample-size rule', value: 'under 5 → “Not enough data”', context: 'every figure shows its sample and links to the pull requests or issues it counted', source: { label: 'README · what is measured', href: `${RI}#what-is-measured` } },
      { claim: 'Open data and API', value: 'CC BY 4.0 · /api/v1', context: 'the full index on a data branch, a read-only API, README badges and Atom feeds of available issues', source: { label: 'data branch', href: `${RI}/tree/data` } },
      { claim: 'Running cost', value: 'none', context: 'no database, no paid API, no card on file: GitHub Actions for the job, static files and cached reads on Vercel’s free tier', source: { label: 'README · cost', href: `${RI}#cost` } },
      { claim: 'Scale of the build', value: '136 commits · 15 pages', context: 'TypeScript, Next.js 16, React 19, three.js; code under AGPL-3.0 with an author-credit notice', source: { label: 'commit history', href: `${RI}/commits/main` } },
    ],
    decisions: [
      { title: 'A scheduled pipeline, not live requests', body: 'The first version read GitHub when someone opened a report, which tied every page view to a rate limit. Now a job in GitHub Actions does all the reading and commits the result to a data branch; the website only reads files. Pages are fast, the free API allowance is spent on keeping the index fresh, and the whole system costs nothing to run.' },
      { title: 'Count the people still waiting', body: 'A plain median of reply times leaves out pull requests nobody answered, so a project that ignores half its contributors can look quick. The Kaplan-Meier estimate, the standard way to measure a wait that has not ended, keeps them in as still waiting. If more than half were never answered there is no median at all.' },
      { title: 'No blended score, and every ranking states its rule', body: 'The GSoC ranking orders organisations by the share of pull requests answered within 7 days, then by outside merge rate, and prints that rule on the page. Nothing is rolled into one health number, because there is no defensible way to weigh the signals for every project.' },
      { title: 'Describe projects, never people', body: 'Author names are stored as one-way hashes and nothing is published per person. Reply hours pool the whole team and are withheld when fewer than three people replied, because the chart would then be one maintainer’s schedule. Maintainers can ask for a repository to be removed.' },
      { title: 'A cohort old enough to judge', body: 'Merge rates use pull requests opened 30 to 120 days ago. Newer ones have not had time to be answered or merged, and including them would make every project look worse than it is.' },
      { title: 'Open by default', body: 'The dataset is on a public branch under CC BY 4.0 with a read-only API, so anyone can check a figure against GitHub or build on it. The code is AGPL-3.0, so a copy run as a website must publish its source and keep the author credit.' },
    ],
    wentWrong: [
      { title: 'Bots made projects look fast', body: 'Bots often post the first comment on a pull request, and plenty run on ordinary accounts that GitHub does not mark as bots. Detection now works on three levels: account type, name (CI, CLA and -bot accounts), and behaviour, so an account that answers within a minute on most pull requests, or posts the same templated message again and again, no longer counts as a reply.' },
      { title: 'GSoC organisations are not GitHub organisations', body: 'Some GSoC organisations are umbrellas whose projects live under several other GitHub accounts, and some do not work on GitHub at all. They now go through a hand-checked mapping file; the ones that cannot be mapped are listed as not measured instead of being ranked last for silence.' },
      { title: 'Small organisations topped the ranking', body: 'An organisation with a handful of pull requests could post a perfect reply rate by chance. A place in the ranking now needs 20 outside pull requests; smaller organisations are listed after it with their figures.' },
      { title: 'Changed definitions left stale results', body: 'When a definition changed, repositories already stored were still shown under the old rules until their turn came round. Results now record which rules produced them, are re-read when those rules change, and a share of each run’s budget is reserved for those full re-reads.' },
    ],
    limitations: [
      'Projects that review on a mailing list, Gerrit or GitLab look silent here; organisations that do not work on GitHub are listed as not measured.',
      'A bot that fits none of the detection rules still counts as a person and makes a project look faster than it is.',
      'GitHub only marks someone as a member when their membership is public, so a core developer with private membership counts as an outside contributor.',
      'A reply from another outside contributor counts as a human reply. It is an answer, but not a maintainer’s.',
      'Claims on starter issues are detected from English comment wording; a claim written differently is missed.',
      'A pull request answered only by an approving review, without a comment, looks unanswered.',
      'Tone is not measured. Nothing here tells you whether a community is welcoming.',
    ],
    next: [
      'Read approving reviews, so pull requests answered only by a review count as answered.',
      'Measure projects that review on GitLab or Gerrit instead of listing them as not measured.',
      'Detect claims on starter issues written in languages other than English.',
    ],
    lastVerified: '2026-10-04',
  },

  'printer-recommendations': {
    slug: 'printer-recommendations',
    problem: [
      'OpenPrinting’s Foomatic database records 6,657 printers with their drivers and capabilities. You could look a printer up. You could not ask the database what to do next: “my printer is discontinued, what is similar?” or “find me a colour laser printer with good Linux support.”',
      'The constraint shaped everything: the OpenPrinting website is a statically exported Next.js application on GitHub Pages. There is no request-time backend and no database behind these features. The expensive work has to happen at build time, and the browser’s job has to stay small.',
    ],
    pipeline: {
      title: 'From Foomatic XML to a 3 KB shard',
      steps: [
        'foomatic-db XML is parsed and normalised into 6,657 printer records during the site’s generate step.',
        'Each printer is encoded as a feature vector in a 463-dimension space: driver families, command sets, PostScript and PCL levels, colour, mechanism type, resolution tiers and support grade. Drivers that foomatic-db marks obsolete are then excluded, so a superseded driver never counts as shared evidence; that leaves 415 dimensions active in the published build.',
        'Candidates are ranked by IDF-weighted cosine similarity, so sharing a rare driver (necp6, 8 printers) counts for far more than sharing postscript (1,746 printers).',
        'The score is damped by how much evidence the pair actually shares, then multiplied by penalties for capability conflicts in type, colour and extreme resolution gaps.',
        'Results below a minimum score are dropped, the top 10 are kept in deterministic score-then-id order, and human-readable explanations are generated from the shared attributes.',
        'Output is one JSON shard per printer, median 3.2 KB. A printer page fetches its own record and recommendations instead of a 24 MB aggregate.',
        'The assistant is a deterministic local pipeline over the same artifacts: normalisation, entity resolution, intent classification, a typed query against local data, a typed response. It is not a language model connected to an API, so it cannot invent printers outside the catalogue.',
      ],
      note: 'Do the expensive work before deployment. Keep the browser’s job small.',
    },
    evidence: [
      { claim: 'Perfect-score saturation eliminated', value: '86.8% → 0%', context: 'share of recommendations scoring exactly 1.0, before and after the scoring redesign; measured by the project’s evaluation pipeline', source: { label: 'final report', href: REPORT } },
      { claim: 'Scores now track evidence', value: '0.078 → 0.851', context: 'correlation between supporting evidence and score', source: { label: 'final report', href: REPORT } },
      { claim: 'Misleading explanation claims', value: '1,470 → 0', context: 'final validation reaches zero false claims', source: { label: 'final report', href: REPORT } },
      { claim: 'Scale', value: '6,657 printers · 463 dimensions', context: 'the full Foomatic printer set and the engineered feature space; 415 dimensions stay active once obsolete drivers are excluded. One shard each, median 3.2 KB', source: { label: 'PR #236 · quality doc', href: `${OP}236` } },
      { claim: 'Recommendations pull request', value: '+4,013 lines · 34 files', context: '37 commits; merged by the maintainer on 20 Oct 2026', source: { label: 'PR #224', href: `${OP}224` } },
      { claim: 'Assistant pull request', value: '+5,952 lines · 32 files', context: '58 commits; screen recording in the PR; merged by the maintainer on 20 Oct 2026; live on openprinting.github.io', source: { label: 'PR #230', href: `${OP}230` } },
      { claim: 'Documentation', value: '+1,091 lines · +177 lines', context: 'recommendations: data formats, pipeline architecture, evaluation, regeneration, UI contract (PR #236); the site-wide assistant (PR #249); both merged on 20 Oct 2026', source: { label: 'PR #236 · PR #249', href: `${OP}236` } },
    ],
    decisions: [
      { title: 'Build time, not request time', body: 'Everything is generated during the site build. No backend, no external API, and no data leaves the static site. This is what makes the feature deployable on GitHub Pages at all, and it is why every printer page loads a few kilobytes instead of the whole dataset.' },
      { title: 'An engineered similarity pipeline, not a trained model', body: 'With no ground-truth “replacement printer” dataset there was nothing to train against, and a black box could not have explained its own recommendations. An explicit pipeline can: every recommendation shows the evidence behind it.' },
      { title: 'Rare evidence should matter more', body: 'Common features are not necessarily informative. IDF weighting makes sharing a driver used by eight printers count far more than sharing one used by 1,746.' },
      { title: 'Similarity is not enough', body: 'A recommendation supported by one weak signal should not look as confident as one supported by many independent signals. Evidence damping and conflict penalties encode that directly.' },
      { title: 'A deterministic assistant that reuses the recommendation artifacts', body: 'The assistant does not recompute or re-rank; it uses the same shards, scores and shared features as the printer pages, so “similar” means one thing everywhere. Being deterministic, it is reproducible and grounded in the data.' },
      { title: 'Unknown is not false', body: 'Foomatic records duplex support for no printer at all. Answering “no” to “does this printer support duplex?” would be wrong. The assistant reports a data gap instead of guessing; missing colour information does not mean monochrome.' },
    ],
    wentWrong: [
      { title: 'The first scoring model looked right and was wrong', body: 'The first version produced too many perfect-looking recommendations: 86.8% of scores saturated at 1.0. The cause was sparse data. Cosine similarity made two printers that shared a generic driver look identical, because that one shared feature was most of what either record contained. IDF weighting, evidence damping and capability-conflict penalties took saturation to 0% and moved the evidence-to-score correlation from 0.078 to 0.851. The evaluation harness now fails if any documented metric drifts.' },
    ],
    limitations: [
      'The metrics measure internal consistency and scoring behaviour, not human-labelled recommendation accuracy. Foomatic has no ground-truth replacement dataset to measure against.',
      'Capabilities that Foomatic does not record (duplex, for example) cannot be recommended on; the assistant says so rather than guessing.',
    ],
    next: [
      'A small hand-labelled set of known replacement pairs, to put a human-judged number next to the internal-consistency ones.',
    ],
    lastVerified: '2026-10-20',
  },
  'openprinting-search': {
    slug: 'openprinting-search',
    problem: [
      'The OpenPrinting website is a statically exported Next.js application on GitHub Pages. There is no server to run a query against, and the site had a placeholder search that did nothing useful. It also had more than 200 news posts and pages worth finding.',
      'The constraint was the same one that later shaped the GSoC work: anything expensive has to happen at build time, and the browser has to do only the cheap part. The result is a search that works entirely from a JSON file the site already ships.',
    ],
    pipeline: {
      title: 'From Markdown to an answer, with no server',
      steps: [
        'A prebuild step runs before every production build and walks every Markdown post in the content directory.',
        'Each post is parsed into an AST with unified and remark-parse, then walked to extract the title, the h1 to h3 headings, a snippet, and normalised body text. Code blocks and formatting artifacts are stripped so they cannot pollute results.',
        'The extractor writes one versioned static index file, public/search/static-index.json, which the deploy ships like any other asset. The live index holds 263 documents.',
        'In the browser, MiniSearch builds its in-memory index lazily on the first query, so visitors who never search pay nothing.',
        'Ranking is weighted: title matches count three times, headings twice, body once. Fuzzy matching with a 0.2 threshold tolerates typos, and results are capped at the top eight.',
        'The modal opens with Cmd or Ctrl + K, debounces input by 200 ms, shows a loading state during initialisation, handles empty results, and closes on Escape.',
      ],
      note: 'Do the expensive work before deploy. Keep the browser’s job small.',
    },
    evidence: [
      { claim: 'Live in production', value: 'openprinting.github.io', context: 'press Cmd or Ctrl + K on any page; the index is served from /search/static-index.json', source: { label: 'live index', href: 'https://openprinting.github.io/search/static-index.json' } },
      { claim: 'Index size', value: '263 documents', context: 'measured from the live index on 2026-09-29; the PR indexed 200+ posts at the time', source: { label: 'live index', href: 'https://openprinting.github.io/search/static-index.json' } },
      { claim: 'Search system', value: '+793 lines · 14 files', context: 'build-time extractor, runtime engine, modal UI, architecture doc; 13 commits, merged 2026-03-06', source: { label: 'PR #18', href: `${STAGING}18` } },
      { claim: 'Deployment fix', value: '1 file', context: 'the generated index was gitignored and never reached GitHub Pages; fixed the same day', source: { label: 'PR #22', href: `${STAGING}22` } },
      { claim: 'Merged and in production', value: '2 pull requests', context: 'reviewed and merged in the staging repository, then promoted to the production history under my name', source: { label: 'production history', href: `${OPC}bf736416e141d87112c9a273ccbc1016768b717d` } },
      { claim: 'Ranking', value: 'title ×3 · headings ×2 · body ×1', context: 'fuzzy threshold 0.2, top 8 results, 200 ms debounce', source: { label: 'PR #18', href: `${STAGING}18` } },
    ],
    decisions: [
      { title: 'Two layers, separated on purpose', body: 'A build-time indexing layer and a client-side runtime layer, with a typed schema between them. The build side can change how it extracts text without touching the UI, and the runtime can change ranking without re-parsing Markdown.' },
      { title: 'AST parsing instead of regular expressions', body: 'Markdown is not regular. Parsing with unified and remark-parse and walking the tree gives clean titles, headings and body text, and makes it trivial to drop code blocks, which would otherwise dominate matches with identifiers.' },
      { title: 'MiniSearch in the browser', body: 'A small, dependency-free full-text engine that supports field boosting, fuzzy matching and prefix search. It fits the static-export constraint exactly: fetch one JSON file, build the index in memory, answer locally.' },
      { title: 'Lazy initialisation and a base-path-aware fetch', body: 'The index is only fetched and built on the first keystroke, and the fetch respects the Next.js base path so the same code works in development, in preview builds and on GitHub Pages.' },
      { title: 'Designed for a second source', body: 'The schema anticipated a second index, the Foomatic driver lookup, without an architectural change. The live site now offers exactly that as a second search scope.' },
    ],
    wentWrong: [
      { title: 'The index never reached production', body: 'The generated index file was listed in .gitignore, so the deployed site fetched a path that did not exist and search failed silently in production while working locally. PR #22 fixed the ignore rule the same day. The general lesson came back during the trailing-slash investigation months later: a build that only breaks in the deploy environment needs a check that runs in the deploy environment.' },
    ],
    limitations: [
      'The whole index ships to the browser on first search, about 1.9 MB uncompressed for 263 documents. Fine at this size; a much larger site would want a sharded or prefix-split index.',
      'Ranking is lexical. There is no semantic matching, which is the right trade for a static site with no server.',
      'Results are capped at eight; there is no pagination.',
    ],
    next: [
      'Compress or shard the index if the post count keeps growing.',
      'Add a CI check that the deployed site can fetch the index, so a regression of the PR #22 bug is caught before merge.',
    ],
    lastVerified: '2026-09-29',
  },
  'libcupsfilters-raster': {
    slug: 'libcupsfilters-raster',
    problem: [
      'When Linux prints, CUPS filters turn the document into raster data the printer understands. Those filters live in libcupsfilters, a C library. An Apple Raster or PWG Raster file starts with a header, and one field in it is the total number of pages.',
      'Issue #435 reported that with a driverless PPD the Ghostscript filter wrote 0 into that field. A Samsung AirPrint printer that only accepts Apple Raster rejected the file and printed a “URF Decoding fail” page instead. The same file with the count patched to the real number printed fine, so the count was the only problem.',
      'I asked to take the issue the day it was reported. The fix was merged that night, and checking the filters beside it turned up four more bugs.',
    ],
    pipeline: {
      title: 'From one wrong number to five merged fixes',
      steps: [
        'Reproduce it. I ran gstoraster on a two-page PDF with a driverless PPD generated by libcups for an Apple Raster only printer, and read the page count straight from the file header: 0 with the PPD, 2 without.',
        'Find the cause. cfRasterPrepareHeader() copies the sample header a PPD supplies and never sets the page count. Only the path without a PPD filled it in, from the job-impressions option.',
        'Fix it at the source (PR #439). cfFilterGhostscript() already counts the input pages, so that count now goes into the header for Apple Raster and PWG Raster, with or without a PPD. If Ghostscript makes the copies itself the count is multiplied; copies already made by pdftopdf are part of the count and are not multiplied again.',
        'Check the filters beside it (PR #442). pdftoraster and pclmtoraster had the same wrong count. Both already count the pages before writing the first header, so they now use it.',
        'Follow a crash (PR #443). Testing pclmtoraster on an empty file crashed it. The filter keeps its data in a local struct that was never initialised; a function to initialise it existed, but nothing called it.',
        'Follow the copies (PR #444). With hardware copies, pdftoraster always asked for 1 copy. It read its input to the end into a temporary file, then tried to read the same input again for the comments pdftopdf leaves, and found nothing. It now reads them from the temporary file.',
        'Follow a silent failure (PR #566). When pdftoppm, the tool pdftoraster uses to draw pages, failed, the filter logged it and still reported success. A variable was declared twice, so the check read the one that was always 0. The filter now stops and returns an error.',
      ],
      note: 'Fix the reported bug, then look for the same mistake in the code beside it.',
    },
    evidence: [
      { claim: 'Page count with a PPD', value: '0 → 2', context: 'two-page PDF, driverless PPD, Apple Raster output from gstoraster; the count is read from the file header', source: { label: 'PR #439', href: `${LCF}439` } },
      { claim: 'Page ranges respected', value: '5 → 3', context: 'pdftoraster, 5 pages with page-ranges=2-4 and job-impressions=5: the header said 5 while 3 pages were printed', source: { label: 'PR #442', href: `${LCF}442` } },
      { claim: 'Copies in the header', value: '1 → 3', context: 'NumCopies in the PWG Raster header: 2 pages, 3 hardware copies, pdftopdf in front', source: { label: 'PR #444', href: `${LCF}444` } },
      { claim: 'Empty input', value: 'crash → clean exit', context: 'pclmtoraster on an empty file crashed in 3 of 3 runs of a normal build; it now exits with code 0', source: { label: 'PR #443', href: `${LCF}443` } },
      { claim: 'Failure is reported', value: 'returns 0 → returns 1', context: 'pdftoraster when pdftoppm exits with an error or crashes; before, a failure on page 2 of 3 mixed page 3 into page 2 and the job still looked successful', source: { label: 'PR #566', href: `${LCF}566` } },
      { claim: 'Cases measured', value: '8 before/after cases', context: 'page count for PDF and PostScript input, with and without a PPD, page ranges, and copies made by Ghostscript or by pdftopdf; every “after” matches the pages in the file', source: { label: 'PR #439', href: `${LCF}439` } },
      { claim: 'Regression check', value: 'make check unchanged', context: '52 pass, 3 skip, 0 fail, the same before and after the first fix', source: { label: 'PR #439', href: `${LCF}439` } },
      { claim: 'Turnaround', value: 'reported and fixed the same day', context: 'issue opened on 10 Dec 2026; first fix merged that day, three more on 11 Dec and the fifth on 23 Dec, all by the maintainer', source: { label: 'issue #435', href: 'https://github.com/OpenPrinting/libcupsfilters/issues/435' } },
      { claim: 'Size', value: '+79 lines · 5 pull requests', context: 'one commit and one bug per pull request; 6 file changes across ghostscript.c, pdftoraster.c and pclmtoraster.c', source: { label: 'merged PRs', href: 'https://github.com/OpenPrinting/libcupsfilters/pulls?q=is%3Apr+author%3Agativarshney+is%3Amerged' } },
    ],
    decisions: [
      { title: 'Count the pages, do not trust the option', body: 'job-impressions describes the document as submitted, so it ignores page ranges and number-up. A job of 5 pages printing pages 2 to 4 would claim 5. The filters already count the real pages, so the header now uses that and falls back to the option only in streaming mode, where pages are not counted.' },
      { title: 'One bug per pull request', body: 'The first fix covered the Ghostscript filter only and said in its description that three sibling filters had the same bug, to be fixed in a follow-up. Five small pull requests are faster to review than one large one, and each can be reverted alone.' },
      { title: 'Leave pwgtoraster out', body: 'It only knows the page count after it has read the whole stream, and the count declared in its input is not reliable either. A fix there needs a different approach, so I said so instead of guessing.' },
      { title: 'Make the crash reproducible', body: 'An uninitialised variable crashes or not depending on what happens to be in memory. Building with -ftrivial-auto-var-init=pattern fills uninitialised locals with a pattern, so the crash and the fix can be shown every time rather than “3 of 3 runs here”.' },
      { title: 'Fail the same way the other filters do', body: 'When their external tool fails, the Ghostscript and MuPDF filters stop and return 1. pdftoraster now does the same when pdftoppm fails, while a canceled job still returns 0 as before. The default is “error”, so a path that forgets to set the result cannot report success by accident.' },
      { title: 'Restore two older fixes along with the new one', body: 'Once pdftoraster actually read the pdftopdf comments, two old parser bugs would have come back: a comment without a colon crashed the filter, and “Collate : true” was read as false. Both had been fixed years ago and lost when the file was converted from C++ to C. The Ghostscript filter still had them, so I restored them.' },
    ],
    wentWrong: [
      { title: 'No printer to test on', body: 'Every measurement here comes from reading the output files, not from paper. I said so in each pull request. One open question follows from it: whether NumCopies in a PWG Raster header could combine with the copies sent over IPP on a real driverless printer.' },
      { title: 'One test fails on master in my setup', body: 'test-ghostscript-adobe-reader-ps.sh fails for me on an unmodified checkout too, so “make check gives the same result as master” is the honest claim for the later pull requests, not “all tests pass”.' },
    ],
    limitations: [
      'Verified by reading headers and comparing filters against each other, not on a physical printer.',
      'pwgtoraster still writes the page count it is given; that filter was left out on purpose.',
      'Apple Raster has no field for copies, so the copies fix changes nothing for that format.',
    ],
    next: [
      'A test in make check that reads the page count and copies back from the header, so these cannot regress silently.',
      'A reliable page count for pwgtoraster, which sees its input as a stream.',
      'A run on a real driverless printer for the copies case.',
    ],
    lastVerified: '2026-12-24',
  },
};
