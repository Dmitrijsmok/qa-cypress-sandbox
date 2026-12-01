# qa-cypress-sandbox

A small end-to-end test project that runs Cypress tests in a Jenkins pipeline inside Docker and publishes JUnit results.

It tests the public Cypress demo site (`https://example.cypress.io`), so it needs no credentials and no private data.

## What it shows

- **Cypress + TypeScript** UI tests, including a negative test (a disabled checkbox must stay unchecked).
- **Bash wrapper** (`run-tests.sh`) that runs Cypress with the JUnit reporter and turns the result into a clear exit code. Jenkins decides pass or fail only from that exit code.
- **Jenkins pipeline** (`Jenkinsfile`): `npm ci`, then the tests under `xvfb-run`, then JUnit results published in `post { always }`, so the report appears for green and red builds alike.
- **Docker image** (`Dockerfile`): Jenkins LTS with Node 22 and the Linux libraries Cypress needs.

## Project layout

| Path | Purpose |
| --- | --- |
| `cypress/e2e/actions.cy.ts` | Test cases for the demo site's Actions page |
| `cypress.config.ts` | Base URL and spec pattern |
| `run-tests.sh` | Runs Cypress with the JUnit reporter, prints PASS or FAIL, exits 1 on failure |
| `Jenkinsfile` | Install, Test, publish JUnit results |
| `Dockerfile` | Jenkins image with Node and Cypress dependencies |

## Run locally

```bash
npm ci
npx cypress run
```

On Linux (or inside the Jenkins container), the same command Jenkins uses:

```bash
xvfb-run -a bash run-tests.sh
```

JUnit XML files are written to `results/`.

## Run in Jenkins

1. Build an image from the `Dockerfile` and start Jenkins from it.
2. Create a Pipeline job that uses this repository's `Jenkinsfile`.
3. Run the job. The build page shows the JUnit test results for every run.

## Checking that the tests can fail (mutation check)

A test that never fails proves nothing, so I broke one on purpose and watched the pipeline:

1. Changed the expected heading from `Actions` to `Actionz` (commit `TEMP: break test ...`).
2. The Jenkins build went red and the JUnit report named the failing test and the reason.
3. Reverted the change with `git revert`, and the build went green again.

The first attempt went red for the wrong reason: a git ownership error in the Jenkins workspace, not the broken test. I read the log, fixed the cause, reran the check, and only then trusted the red build. That is why the history has two break-and-revert pairs before JUnit publishing was added, and a third pair that checks the JUnit report itself.

## Why the wrapper script

Cypress returns the number of failed tests as its exit code. The wrapper turns any failure into exit code 1, prints a short PASS or FAIL line for the console log, and clears old results first so a stale report can never hide a new failure.
