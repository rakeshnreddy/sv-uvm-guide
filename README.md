# SV/UVM Hub

A free, open-source course in SystemVerilog, UVM and AMBA verification, for engineers from their first testbench to expert topics.

**Live site: <https://sv-uvm-guide.rakesh-n99.workers.dev>**

No account is needed. Progress, notes, quiz results and flashcard schedules are kept in your own browser; you can export, import or reset them on the site's Settings page.

## What is on the site

- **[Curriculum](https://sv-uvm-guide.rakesh-n99.workers.dev/curriculum):** more than 100 lessons in four tiers, with figures, interactive models, quizzes and flashcards.
- **[Practice](https://sv-uvm-guide.rakesh-n99.workers.dev/practice):** downloadable labs, exercises, interactive models and a waveform studio.
- **[Interview prep](https://sv-uvm-guide.rakesh-n99.workers.dev/interview-prep):** question banks with answers.
- **[Projects](https://sv-uvm-guide.rakesh-n99.workers.dev/projects):** briefs for larger verification projects.

The site does not compile or simulate SystemVerilog. Run lab code in your own simulator.

| Tier | For |
|---|---|
| 1. Foundations | Engineers new to verification or SystemVerilog: the language, time and races, a first self-checking testbench |
| 2. Intermediate | Class-based verification and UVM: randomization, coverage, assertions, a complete UVM environment |
| 3. Advanced | Working verification engineers: scoreboards, verification IP, multi-agent environments, register models, AMBA protocols |
| 4. Expert | Senior engineers: debug at scale, methodology, formal, PSS, power, system-level verification |

New here? Choose a route on the [curriculum page](https://sv-uvm-guide.rakesh-n99.workers.dev/curriculum#routes), or take the [placement quiz](https://sv-uvm-guide.rakesh-n99.workers.dev/quiz/placement).

## Run it locally

You need Git and Node.js 20, the version CI uses. The `cf:*` scripts need Node 22.

```bash
git clone https://github.com/rakeshnreddy/sv-uvm-guide.git
cd sv-uvm-guide
cp .env.example .env.local
npm install
npm run dev
```

Open <http://localhost:3000>. The defaults in `.env.example` run the site as it is deployed: no sign-in, no database and no API keys. The file describes the optional settings.

`npm install` also downloads the Playwright browsers. Set `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` to skip that.

## Checks

| Command | What it does |
|---|---|
| `npm run type-check` | TypeScript |
| `npm run lint` | ESLint |
| `npm test` | Unit and component tests (Vitest) |
| `npm run validate:content` | Curriculum files and the search index |
| `npm run test:sv` | Compiles the SystemVerilog sources; needs Verilator, and `UVM_HOME` set to a uvm-core 2020.3.1 checkout |
| `npm run build` | Regenerates the curriculum data, type-checks and builds |
| `npm run test:e2e:release` | Playwright tests in Chromium |

Pull requests run these in GitHub Actions ([quality-gates.yml](.github/workflows/quality-gates.yml)). The pre-commit hook lints staged files and runs the unit tests related to staged code.

### Playwright setup & troubleshooting

On Linux, Playwright's browsers need system libraries. `npm install` tries to install them and carries on with a warning if it cannot, for example without root access. In that case run `npx playwright install-deps` with root access, or install the libraries it names (`npx playwright install-deps --dry-run` lists them). If your system already has them, set `PLAYWRIGHT_SKIP_INSTALL_DEPS=true`. [CONTRIBUTING.md](CONTRIBUTING.md#running-the-playwright-suites-locally) explains the test modes.

## Where things are

| Path | Contents |
|---|---|
| `content/curriculum/` | Lessons (MDX), labs, and the manifest that sets their order |
| `content/flashcards/`, `content/interview-questions/` | Flashcards and interview question banks |
| `src/` | The Next.js app (App Router), components and models |
| `scripts/` | Generators and checks |
| `tests/` | Vitest and Playwright tests |
| `docs/` | Plans, audits, decisions and runbooks |

## Deployment

The site runs on Cloudflare Workers through OpenNext. Every push to `main` builds and deploys it. Setup, limits and release checks are in [docs/deploy/cloudflare.md](docs/deploy/cloudflare.md).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [pull request checklist](docs/pr-checklist.md). Open work is listed in [TASKS.md](TASKS.md).

## License

[MIT](LICENSE)
