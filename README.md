# Playwright TypeScript Test Automation Framework

[中文文档](README.zh-CN.md)

A maintainable end-to-end and API test automation framework built with
Playwright and TypeScript. It demonstrates a production-style test design:
Page Object Model (POM), reusable fixtures, data-driven UI coverage,
authenticated API clients, diagnostics, Allure reporting, Docker execution,
and a Jenkins pipeline.

## Highlights

- **UI automation** — Page Objects and a `PageManager` keep locators and page
  actions out of test specifications.
- **API automation** — `ApiManager` and API-specific classes wrap Playwright's
  `APIRequestContext` for login and article workflows.
- **Authentication reuse** — a global setup logs in once and saves browser
  storage state so UI tests do not repeat the login flow.
- **Reusable fixtures** — custom fixtures provide an authenticated API context;
  scenarios can select an API identity with `apiUserName`.
- **Data-driven tests** — JSON test data covers controls such as date pickers,
  dropdowns, sliders, text fields, and tables.
- **Failure diagnostics** — retry traces, failure screenshots, videos, and
  structured logs help investigate failed runs.
- **Delivery-ready execution** — Docker isolates the runtime and Jenkins runs,
  reports, archives, and retains CI artifacts.

## Technology Stack

| Area | Tooling |
| --- | --- |
| Language | TypeScript |
| Test runner | Playwright Test |
| UI design | Page Object Model and `PageManager` |
| API testing | Playwright `APIRequestContext` |
| Reporting | Allure and JUnit XML |
| Container runtime | Docker / official Playwright image |
| CI/CD | Jenkins Declarative Pipeline |

## Architecture

```mermaid
flowchart TB
    Specs[tests/*.spec.ts] --> Fixtures[fixtures\ncustom test + authentication]
    Specs --> Data[data/*.json\ndata-driven inputs]
    Fixtures --> Pages[pages + PageManager\npage objects]
    Fixtures --> APIs[apis + ApiManager\nauthenticated API clients]
    Pages --> Base[base/BasePage\ncommon UI actions and assertions]
    APIs --> BaseAPI[base/BaseApi\ncommon API helpers]
    Specs --> Config[playwright.config.ts]
    Config --> Evidence[JUnit + Allure results\ntraces, screenshots, videos]
    Jenkins[Jenkinsfile] --> Docker[Docker image]
    Docker --> Specs
    Evidence --> Jenkins
```

## Project Structure

```text
.
├── apis/                 # API business wrappers and ApiManager
├── base/                 # Shared UI and API actions/assertions
├── data/                 # JSON data used by parameterised UI tests
├── fixtures/             # Custom fixtures and global UI login setup
├── pages/                # Page Objects and PageManager
├── test-file/            # Static files for upload/download scenarios
├── tests/                # Playwright specifications
├── utils/                # Logging and common utilities
├── Dockerfile            # Reproducible Playwright runtime
├── Jenkinsfile           # Jenkins Declarative Pipeline
└── playwright.config.ts  # Projects, reporters, retries and diagnostics
```

## How It Works

### UI authentication

`fixtures/uiGlobalSetUp.ts` performs UI login before the run and writes the
authenticated browser state to `.auth/user.json`. Playwright restores that
state for each UI test through `storageState`, which reduces duplicate login
steps and improves run stability.

### API authentication and fixtures

The custom `test` in `fixtures/fixtures.ts` creates an authenticated
`APIRequestContext`. API credentials live in `.auth/apiUser.json` locally, or
are generated temporarily from Jenkins credentials in CI. Choose an identity
for a suite when the test needs a different permission level:

```ts
import { test } from "../fixtures/fixtures";

test.describe("user2 scenarios", () => {
  test.use({ apiUserName: "user2" });

  test("creates an article", async ({ loggedInConduit, ApiUrl }) => {
    // `loggedInConduit` is authenticated as user2.
  });
});
```

### Diagnostics and reports

The Playwright configuration collects a trace on the first retry, screenshots
on failure, and video for each test. Test runs also create JUnit XML and
Allure result files. Generated reports and transient artifacts are ignored by
Git; CI archives them for the build that produced them.

## Prerequisites

- Node.js 20 or later
- npm
- A Playwright-supported browser (installed by the command below)
- Valid UI and API test accounts for the configured demo applications

## Installation and Configuration

```bash
git clone <repository-url>
cd playwright-ts-demo
npm ci
npx playwright install
```

Create a local `.env` file. Never commit it.

```env
TEST_EMAIL=ui-test@example.com
TEST_PASSWORD=your-password
```

Create `.auth/apiUser.json` for the API fixtures. Never commit this file.

```json
{
  "admin": {
    "email": "admin@example.com",
    "password": "your-password"
  },
  "user2": {
    "email": "user2@example.com",
    "password": "your-password"
  }
}
```

## Running Tests

```bash
# Run the complete suite
npm test

# Open Playwright UI mode
npm run test:ui

# Run tests, generate an Allure report, and open it locally
npm run test:report

# Generate or open an existing Allure report
npm run report:generate
npm run report:open
```

On the first run, global setup creates `.auth/user.json`. It contains cookies
and browser storage, so keep it local or inside a short-lived CI workspace.

## Docker

Build the image:

```bash
docker build -t playwright-ts-demo .
```

Run it with UI credentials and a read-only local API-account file. The
container writes its reusable UI storage state separately to `/app/.auth/user.json`:

```bash
docker run --rm --ipc=host \
  -e TEST_EMAIL \
  -e TEST_PASSWORD \
  -v "$(pwd)/.auth/apiUser.json:/app/.auth/apiUser.json:ro" \
  playwright-ts-demo
```

In Windows PowerShell, use `${PWD}` in place of `$(pwd)`.

## CI/CD with Jenkins

The Declarative Pipeline is defined in [`Jenkinsfile`](Jenkinsfile). It is
designed for a Jenkins agent labelled `qa-agent` with Git and Docker access.

```mermaid
flowchart LR
    A[Scheduled or manual build] --> B[Clean workspace and checkout]
    B --> C[Verify Git and Docker runtime]
    C --> D[Build Playwright Docker image]
    D --> E[Create temporary API credential file]
    E --> F[Run Playwright tests in container]
    F --> G[Publish JUnit and Allure results]
    G --> H[Archive build artifacts]
    H --> I[Remove temporary secrets]
```

### Jenkins configuration

- Create **Secret text** credentials named `TEST_PASSWORD`, `ADMIN_PASSWORD`,
  and `USER2_PASSWORD`.
- Configure the build parameters `TEST_EMAIL`, `ADMIN_EMAIL`, and
  `USER2_EMAIL` for the corresponding account names.
- Install and configure the Jenkins Allure plugin and an Allure command-line
  tool to publish Allure results.
- The pipeline runs every 30 minutes by default; change `cron('*/30 * * * *')`
  in the Jenkinsfile if a different schedule is required.

The pipeline mounts secrets only for the disposable test container, archives
`artifacts/**`, and removes its temporary `.ci-secrets` directory after every
build. It retains the last 20 builds and artifacts from the last 10.

## Execution Evidence

This repository intentionally does **not** commit generated Allure reports,
raw Jenkins console logs, videos, or test artifacts. They are build outputs
and may be large, stale, or contain sensitive application data.

For a portfolio or project overview, commit a small, sanitized screenshot set
under `docs/images/` and embed only representative evidence:

| Evidence | Suggested file | What it demonstrates |
| --- | --- | --- |
| Allure suite view | `docs/images/allure-suite.png` | Executed UI/API coverage, pass status, timing, and attachments |
| Jenkins build trend | `docs/images/jenkins-build-history.png` | Repeated pipeline execution and test-result trend |
| Jenkins successful build log | `docs/images/jenkins-success-log.png` | Allure generation, artifact archival, and successful completion |

### Allure test execution

![Allure test execution](docs/images/allure-suite.png)

### Jenkins pipeline history

![Jenkins pipeline history](docs/images/jenkins-build-history.png)

### Successful Jenkins build

![Successful Jenkins build](docs/images/jenkins-success-log.png)

Before committing screenshots, blur or crop browser addresses, internal host
names, user names, build paths, tokens, account details, and any other
environment-specific information. The screenshots should support the project
story; the full report and complete console log belong in Jenkins artifacts.

## Security Notes

- Never commit `.env`, `.auth/`, `.ci-secrets/`, tokens, cookies, passwords, or
  generated reports.
- Do not print passwords, complete tokens, or `storageState` contents in logs.
- Use Jenkins Credentials rather than hard-coding secrets in the Jenkinsfile.
- Rotate any credential that has been exposed in a screenshot, log, commit, or
  shared environment.

## Extending the Framework

1. Add a Page Object in `pages/` for a new UI area and expose it through
   `PageManager` when it is broadly reused.
2. Add a focused spec in `tests/`; keep test intent there and page mechanics in
   the Page Object.
3. Put reusable datasets in `data/` rather than embedding repeated values in
   specs.
4. Add an API wrapper in `apis/` for reusable endpoint workflows.
5. Keep new credentials and generated results outside version control.
