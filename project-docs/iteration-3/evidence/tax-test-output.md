# Tax - Testing and Quality Assurance Evidence

**Owner:** Tharun Swaminathan

**Project:** Ghostfolio Extension - TA Breakers

**Evidence snapshot:** November 29, 2026

## 1. Purpose

This document consolidates the Tax module's numerical regression testing, React component testing, live integration testing, browser end-to-end testing, coverage measurements and manual QA findings.

The results represent recorded executions at identified repository baselines. Overlapping test suites and repeated executions are not counted as additional unique tests.

## 2. Tax-specific regression results

| Test category                    | Recorded result                   | Date      |
| -------------------------------- | --------------------------------- | --------- |
| Tax backend regression           | 271/271 passed                    | Nov 25    |
| Tax React regression             | 174/174 passed                    | Nov 25    |
| CSV export service               | 15/15 passed                      | Nov 23    |
| PDF export service               | 18/18 passed                      | Nov 23    |
| Live integration regression      | 9/9 passed                        | Nov 20    |
| Tax-specific browser E2E         | 2/2 passed                        | Nov 19-20 |
| Full local Chromium E2E          | 10/10 passed                      | Nov 20    |
| Full local Nx coverage execution | 1,507 passed, 1 failed, 1 skipped | Nov 20    |

The November 25 targeted backend and React regression recorded 445 passing tests at commit `52258870d`.

The unsuccessful November 20 full local execution included a shared Dashboard test timeout. Its historical failure is retained in the evidence rather than replaced by subsequent successful CI results.

## 3. Latest main-branch CI verification

Main commit: `3d23d37bb4e006f0abc25b569b26355e77c2655c`

Verification date: November 29, 2026.

| Workflow job           | Result |
| ---------------------- | ------ |
| Application build      | PASS   |
| Lint and format        | PASS   |
| Unit tests             | PASS   |
| Component tests        | PASS   |
| Live integration tests | PASS   |
| Browser E2E tests      | PASS   |

Supporting workflow runs:

- [Build Code - 46230128749](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46230128749)
- [Demo Environment - 46230128741](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46230128741)

### Project-wide test results

- API: 104 passing suites, one skipped suite; 822 passing tests and one skipped test.
- React: 63 passing suites and 493 passing tests.
- Integration: four passing suites and 14 passing tests.
- Browser E2E: 14 passing tests, completed in 52.2 seconds.

These are project-wide CI results and must not be presented as Tax-only test counts.

### Separate workflow failure

[Extract Locales - 46230128731](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46230128731) failed during the Create pull request step.

Recorded error: "GitHub Actions is not permitted to create or approve pull requests."

The six application build and testing jobs succeeded independently of this locale automation failure.

## 4. Tax coverage

### Detailed historical coverage

Source: Build Code run 45736515597, main commit `5d6e4b00f`, reviewed November 26.

| Metric     | Tax backend | Tax React |
| ---------- | ----------: | --------: |
| Statements |      92.46% |    97.13% |
| Branches   |      81.59% |    90.98% |
| Functions  |      94.37% |    99.22% |
| Lines      |      92.38% |    97.08% |

The backend coverage includes 22 Tax files and the React coverage includes 14 Tax files. Shared utilities outside the selected Tax directories are not included in these grouped figures.

[Historical coverage workflow](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/45736515597)

### Latest rounded CI coverage

Source: Build Code run 46230128749, main commit `3d23d37bb`.

| Metric             | Tax backend | Tax React |
| ------------------ | ----------: | --------: |
| Statements         |       92.5% |     97.1% |
| Branches           |       81.6% |     91.0% |
| Functions          |       94.4% |     99.2% |
| Lines              |       92.4% |     97.1% |
| Instrumented lines |         984 |       342 |

The latest rounded measurements are consistent with the earlier detailed coverage snapshot.

## 5. Integration and browser testing

The implemented Tax views are connected to four authenticated backend API endpoints covering FIFO lots, realized gains, dividend records and yearly summaries.

The Tax integration and browser tests exercise supported calculation methods, populated and empty portfolios, year selection and the rendered financial results.

Backend CSV and PDF services have separate automated regression coverage. These tests do not establish the existence of public export endpoints or successful browser downloads.

## 6. Manual QA

The November 23 shared QA checklist initially recorded eleven Tax checks:

- Seven passed.
- Two failed.
- Two blocked.

The monetary-formatting defect was addressed through PR #349. A subsequent dedicated manual retest of that fix has not yet been recorded.

The shared dark-theme defect was addressed through shared React-host changes, and the shared QA log records a successful regression check.

The separate Tax QA checklist marks TAX-QA-03 as partial. The Open/All status selector was exercised, but no closed lot or exact row-count difference was verified.

Final screenshot collection, exact mobile-width verification, controlled API failure/retry verification and external file-viewer inspection remain incomplete.

## 7. Outstanding functionality

- Issue #190: Browser CSV/PDF exports remain blocked by missing public export endpoints.
- Issue #242: Dedicated tax-relevance UI filtering remains incomplete.
- Issue #155: Complete engine-to-export trace integration remains incomplete.

These limitations are excluded from claims of completed browser functionality.

## 8. Supporting repository evidence

- `apps/api/src/app/tax/README.md`
- `docs/testing/tax/2026-11-19-browser-e2e.md`
- `docs/testing/tax/2026-11-20-regression.md`
- `docs/testing/tax/2026-11-23-tax-qa.md`
- `docs/testing/qa-log.md`
- `project-docs/iteration-3/tax-report-section.md`

The comprehensive Tax implementation report was independently reviewed and merged through PR #367.

## 9. Verification limitations

This evidence was consolidated from recorded test outputs, merged repository documentation and GitHub Actions logs. No additional local application tests or Docker rebuilds were performed on November 29.

The final recorded demonstration and manual UI verification remain separate outstanding activities.
