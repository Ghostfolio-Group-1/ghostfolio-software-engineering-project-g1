# Charts - Testing and Quality Assurance Evidence

**Owner:** Arthur Elly Lim

**Project:** Ghostfolio Extension - TA Breakers

**Evidence snapshot:** December 1, 2026

## 1. Purpose

This file records the Charts checks that were actually run, and the manual QA rows that are still open. Project-wide CI totals are not Charts-only totals. Repeated runs are not added together.

## 2. What the Charts tests cover

| Layer       | Location                                                   | What it checks                                                       |
| ----------- | ---------------------------------------------------------- | -------------------------------------------------------------------- |
| Unit        | `libs/common` chart helpers, charts controller specs       | Series, drawdown, and benchmark numbers (#304, #246)                 |
| Component   | chart-series, chart-wrapper, drawdown, waterfall specs     | Loading, empty, error, success (#313, #363)                          |
| Integration | `libs/react-ui/integration/charts-journey.integration.tsx` | Live API: range, kind, drawdown (#327, #364)                         |
| Browser     | `e2e/tests/charts.spec.ts`                                 | `/en/home`: Max to YTD, invested capital, cash, drawdown card (#364) |

The browser test still carries two BLOCKED annotations that predate pull request #246:

- Benchmark screen. `GET /api/v1/charts/benchmark-comparison` is on main. The Overview screen does not call it. The annotation still names open pull request #160.
- Return comparison. `GET /api/v1/charts/return-comparison` is not on main. Open pull request #105. No React screen.

The waterfall client calls `GET /api/v1/charts/waterfall`. That route is not on `ChartsController`.

## 3. Latest main CI

Main commit: `1eb85899fdee35dbb4ba7b570630c76dde80cc6c`

Commit: Merge pull request #246, November 30, 2026.

| Job                    | Result | Duration |
| ---------------------- | ------ | -------- |
| Unit tests             | PASS   | 4m 28s   |
| Component tests        | PASS   | 2m 1s    |
| Application build      | PASS   | 3m 23s   |
| Lint and format        | PASS   | 2m 43s   |
| Live integration tests | PASS   | 7m 51s   |
| Browser E2E tests      | PASS   | 7m 15s   |

Durations are job start to job completion on the runs below.

- [Build Code - 46537110590](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46537110590)
- [Demo Environment - 46537110610](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46537110610)

### Counts printed in those logs

These are project-wide.

| Log line            |                Passed |         Skipped |
| ------------------- | --------------------: | --------------: |
| API unit summary    | 834 tests, 105 suites | 1 test, 1 suite |
| React component job |  494 tests, 63 suites |               0 |
| Integration job     |    14 tests, 4 suites |               0 |
| Browser E2E job     |              15 tests |       0 (45.1s) |

The unit-test job prints the same React totals again (63 suites, 494 tests). Do not add 494 a second time. The same job also printed three smaller unnamed project summaries: 213 tests in 10 suites, 6 tests in 2 suites, and 42 tests in 8 suites. Those lines are not included in the API row above.

### Separate workflow failure

[Extract Locales - 46537110607](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46537110607) failed on `1eb85899f`.

The six build and test jobs succeeded. This locale workflow failure is the same permission class recorded on earlier main commits: GitHub Actions is not permitted to create or approve pull requests. It is not a Charts test failure.

## 4. Manual QA snapshot

Source: `docs/testing/qa-log.md`, Part 2, Tuesday November 24. Eight Charts rows: 3 passed, 4 failed, 1 blocked at that pass.

| ID                          | Result on Nov 24             | Status on December 1                                                                                                                           |
| --------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| C-01 Chart loads            | FAIL, card clipped (#353)    | Issue #353 still open. #295 restacked Overview. No later manual retest is in the QA log.                                                       |
| C-02 Range toggle           | PASS                         | Unchanged in the log.                                                                                                                          |
| C-03 Series toggle          | PASS                         | Unchanged in the log.                                                                                                                          |
| C-04 Empty portfolio        | PASS                         | Unchanged in the log.                                                                                                                          |
| C-05 Keyboard               | FAIL, no focus ring (#338)   | Pull request #338 still open.                                                                                                                  |
| C-06 Dark theme             | FAIL (#342)                  | QA log regression row is PASS after #295.                                                                                                      |
| C-07 Drawdown and waterfall | FAIL, neither mounted (#356) | Drawdown is mounted under Overview via #364 (merged November 30). Waterfall is still not mounted and has no controller route. #356 stays open. |
| C-08 Benchmark              | BLOCKED (#160, #105)         | Benchmark GET is on main via #246. No Overview benchmark line. Return comparison is still #105.                                                |

Do not mark C-01, C-05, C-07, or C-08 as passed from the November 30 CI run. CI did not execute that manual checklist.

## 5. Limits

- No new local Nx run was started for this evidence file. The counts are from the GitHub Actions logs named above.
- `apps/api/src/app/charts/README.md` still says benchmark comparison is only on open pull request #160. The controller on this commit already has `GET benchmark-comparison`. The README was not edited in this documentation pass.
- Browser E2E `charts.spec.ts` still annotates the benchmark GET as only on #160. The route is on main. The screen is not.
