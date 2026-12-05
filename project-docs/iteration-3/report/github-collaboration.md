# GitHub collaboration and version control

Owner: Sesha Siva Sankar. Drafted Fri Dec 4, 2026 per Iteration 3 Sprint Plan Rev2 Section 7 (due
Dec 4, 1:00 PM) and Section 4.3's retrospective-audit requirement; revised Dec 5, 2026 per
Tharun's PR #394 review. All figures below are pulled directly from the GitHub API and CI, not
from memory or prior drafts.

Scope and cutoff: "Iteration 3 window" means PRs/issues/runs with a UTC timestamp from
2026-11-02T00:00:00Z through 2026-12-04T23:59:59Z. All PR/issue/run queries below use `gh`/the
GitHub REST and GraphQL APIs filtered to that UTC range; counts that include PR #393 (merged
2026-12-05T04:45:50Z, after the report draft) are called out explicitly where they appear, rather
than silently folded into the window totals.

## 1. Pull requests merged

"Merged" counts every PR GitHub reports as merged regardless of base branch; "merged into main"
counts only those whose base branch was `main` at merge time. Four Iteration-3-window PRs merged
into an intermediate feature branch rather than main directly — #212, #217, #227 and #257, all
merged Nov 11 as part of the Charts/React-host stacked-branch chain — so the two counts differ:

| Scope                                                      | Merged (any base) | Merged into main |
| ---------------------------------------------------------- | ----------------: | ---------------: |
| Whole repository history                                   |               193 |              188 |
| Iteration 3 window (Nov 2 00:00 - Dec 4 23:59 UTC)         |                97 |               93 |
| Iteration 3 window, including #393 (Dec 5 00:00-05:00 UTC) |                98 |               94 |

Iteration 3 merges by author (Nov 2 - Dec 4 UTC cutoff, any base):

| Author             | Merged PRs (Iteration 3) | Distinct days with a merge |
| ------------------ | -----------------------: | -------------------------: |
| Raniya Shaikh      |                       27 |                         16 |
| Sesha Siva Sankar  |                       27 |                         20 |
| Tharun Swaminathan |                       22 |                         18 |
| Arthur Elly Lim    |                       21 |                          9 |

Days with more than one merge from the same author are listed below for reference. A merge date
alone does not establish compliance or a breach of the Sprint Plan's "two PRs a day" exception
(Nov 6-11): the PR's creation date, any pending work carried from an earlier day, and documented
freeze exceptions all matter and are not re-derived here from merge timestamps alone. Where a
day's cluster is already explained elsewhere in this report (a freeze catch-up, a docs/evidence
day, a demo day) that is noted; days not otherwise explained are listed without a compliance
judgment:

- Raniya: Nov 5 (2), Nov 6 (2), Nov 10 (4), Nov 11 (3) - all inside or adjacent to the demo-build
  window; Nov 16 (2), Nov 20 (2), Nov 26 (2), Dec 2 (2) - outside the window, all docs/evidence or
  Week-check days.
- Sesha: Nov 11 (3), Nov 12 (4) - demo-build window and demo day; Nov 24 (2) - QA bug-fix day
  (fix + regression test); Dec 3 (2) - Sprint Review day.
- Tharun: Nov 7 (2), Nov 18 (2) - outside the window (integration-test day split across two PRs);
  Nov 10 (2), Nov 11 (2) - inside the window.
- Arthur: Nov 11 (6) - freeze-eve catch-up inside the window; Nov 12 (2) - demo day; Nov 26 (3) and
  Nov 30 (5) - the post-freeze catch-up days that produced the late-merge cluster in Section 3.

## 2. Reviews per member (Iteration 3 window)

Counted across the 97 PRs merged in the window (review rounds on PRs still open as of Dec 4 - #365,
#351, #338, #254, #253, #226, #160, #105 - are not included here since those PRs haven't merged
yet):

| Reviewer           | Review events | Distinct PRs reviewed | Approved | Changes requested | Commented |
| ------------------ | ------------: | --------------------: | -------: | ----------------: | --------: |
| Tharun Swaminathan |            72 |                    30 |       30 |                26 |        16 |
| Sesha Siva Sankar  |            39 |                    29 |       29 |                10 |         0 |
| Arthur Elly Lim    |            39 |                    26 |       25 |                10 |         4 |
| Raniya Shaikh      |            36 |                    20 |       20 |                16 |         0 |

Every merged PR in the window has at least one review from someone other than its author,
consistent with the reviewer-ring rule (Sesha -> Tharun -> Arthur -> Raniya -> Sesha); the
"review events" column is higher than "distinct PRs" because several PRs went through more than
one round (for example this report's own PR #388 and PR #390 each needed a follow-up review).

## 3. Issues opened and closed

Query: GitHub REST `issues` endpoint, `state=all`, filtered to items where `pull_request` is null
(so merged/closed PRs aren't double-counted as issues) and `created_at` or `closed_at` falls
inside 2026-11-02T00:00:00Z - 2026-12-04T23:59:59Z respectively. "Issues closed" includes
carry-over issues opened before the window but closed inside it, not only issues opened and
closed within the window; the two rows are independent populations, not a before/after pair on
the same set.

| Metric                                                  | Iteration 3 window |
| ------------------------------------------------------- | -----------------: |
| Issues opened (`created_at` in window)                  |                 94 |
| Issues closed (`closed_at` in window, incl. carry-over) |                 74 |

Opened by author:

| Author             | Issues opened |
| ------------------ | ------------: |
| Raniya Shaikh      |            37 |
| Sesha Siva Sankar  |            27 |
| Tharun Swaminathan |            22 |
| Arthur Elly Lim    |             8 |

Still open as of Dec 4: #186, #189, #190, #198, #199, #204, #205, #206, #220, #224, #242, #244,
#247, #272, #283, #300, #319, #337, #350, #354, #355, #356, #357, #381. Most of these are already
accounted for elsewhere in this report as known open items (#355, #357, #354, #356 - see the
Dashboard and Charts sections; #224 is a carry-over Risk test-coverage issue that appears stale -
it predates the Phase B unit/component/integration/E2E work that superseded it, and should be
closed or re-scoped rather than carried into Iteration 4 as-is).

## 4. Stale or late pull requests

Open PRs as of Dec 4, oldest first:

| PR   | Author | Opened | Age (days) | Status                                                                   |
| ---- | ------ | ------ | ---------: | ------------------------------------------------------------------------ |
| #105 | Arthur | Oct 14 |         51 | Open; return-comparison UI still has no screen on main                   |
| #160 | Arthur | Oct 27 |         38 | Open; benchmark endpoint's UI control still not mounted                  |
| #226 | Arthur | Nov 6  |         28 | Open; pointer readout                                                    |
| #253 | Tharun | Nov 10 |         24 | Open; CSV/PDF download UI shell, blocked on #190                         |
| #254 | Arthur | Nov 11 |         23 | Open; benchmark overlay / total-vs-price-return view                     |
| #338 | Arthur | Nov 23 |         11 | Open; keyboard focus ring and chart-mark contrast                        |
| #351 | Sesha  | Nov 24 |         10 | Converted to draft Dec 4 per Raniya's review; next-iteration work        |
| #365 | Sesha  | Nov 26 |          8 | Test-only, late (post-freeze); fixed per review Dec 4, re-review pending |

Late merges after the Nov 25, 6:00 PM bug-fix freeze (from `mergedAt`, all times UTC): 16 PRs
merged between Nov 26 and Nov 30 - #363, #313, #295, #346, #360, #362, #367, #372, #370, #374,
#376, #293, #294, #364, #368, #246. Checked each by its changed-files list (not by title alone):

- **Production code changed:** #293, #294, #246 (previously identified), plus #295
  (`home-overview.component.ts`, `react-host.component.ts`, `chart-series-card.tsx`,
  `interactive-chart.tsx`, `tax-workspace.tsx`, `line-chart.component.ts` and others) and #362
  (`risk-evaluation.service.ts`, `exposure.service.ts`, `target-allocation.mapper.ts`,
  `risk-threshold-row.tsx`) — five PRs so far. #364 is also production despite its `test(charts):`
  title: alongside its `.spec.tsx` files it adds `DrawdownCard` into `InteractiveChart`
  (`interactive-chart.tsx`), a real UI change, not a test-only commit — so PR titles don't reliably
  signal whether a late merge touched production code and weren't relied on here.
- **Test/docs/tooling only, no production files:** #363, #313, #346, #360, #367, #372, #370,
  #374, #376, #368 (checked individually; #313's non-spec files are integration-test harness code
  under `libs/react-ui/integration/`, not application source).

None of the six production-code PRs (#293, #294, #246, #295, #362, #364) carries a PR comment
recording a separate freeze-exception approval (a normal code-review approval from Raniya is on
each, but that is not the same thing as a freeze waiver per the Sprint Plan's escalation rules,
Section 8). This was already raised in the Oct 1 - Dec 2 Scrum-summary and conclusion sections for
the original three; it is repeated and corrected here (three PRs understated the true count) as
the GitHub-audit evidence for it.

## 5. CI runs and pass rate (Iteration 3 window)

816 workflow runs recorded Nov 2 - Dec 4:

| Workflow          | Success |   Total | Pass rate |
| ----------------- | ------: | ------: | --------: |
| Build code        |     287 |     299 |     96.0% |
| Demo environment  |     177 |     206 |     85.9% |
| Docker image CD   |     194 |     195 |     99.5% |
| daily-pr-fallback |      21 |      24 |     87.5% |
| Extract locales   |      27 |      92 |     29.3% |
| **Overall**       | **706** | **816** | **86.5%** |

`Extract locales` is the outlier and is not a measure of application quality: every investigated
failure (see the Risk and Tax report sections, and the Dec 1-2 CI checks) traces to the same
cause - GitHub Actions not being permitted to open a pull request for the generated locale diff -
not to a broken build, test or deploy. `Build code` and `Demo environment` are the two workflows
that actually gate a merge (lint, unit, component, build, integration, E2E) and both stayed in the
mid-80s-to-mid-90s range across 97 merges and dozens of re-pushes, consistent with the freeze-era
CI links already cited per-feature in Sections 7-9.

## 6. Test counts (current, confirmed Dec 4)

Taken from the latest main commit as of this check, `767886274` (after PR #390), via CI runs
[47037123659](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/47037123659)
(`Build code`) and
[47037123604](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/47037123604)
(`Demo environment`):

| Layer                                                          | Result                                                                                                                                        |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Unit tests job (5 projects: common, ui, react-ui, client, api) | 1,589 passed, 1 skipped (213 + 6 + 494 + 42 + 834)                                                                                            |
| Component tests job                                            | 494 passed, 63 suites (the react-ui specs also run inside the Unit tests job - a known tooling duplication, not double-counted test coverage) |
| Integration tests job                                          | `demo-smoke.sh`: 8 routes OK; Jest harness: 14 passed                                                                                         |
| E2E tests job                                                  | 15 passed                                                                                                                                     |

These match the figures already published in Section 3.6 of the architecture/testing/QA section
(PR #370/#390) and in the Risk, Tax and Charts sections; this is an independent re-check against
live CI on Dec 4, not a copy of the earlier numbers.

## 7. Summary

Collaboration mechanics held up across the iteration: every merged PR carries an independent
review consistent with the reviewer ring, and CI stayed green on the workflows that actually gate
a merge. Same-day multiple-merge clusters outside the Nov 6-11 exception window are explained
individually above rather than labeled compliant or non-compliant on timestamps alone. The open
items are: eight stale PRs (mostly Charts work that was never finished - #105, #160, #226, #254,
#338 - plus Tax's blocked #253, and Sesha's two Risk PRs #351/#365 handled today), 24 open issues
(four of which - #355, #356, #357, #354 - are already tracked as next-iteration work elsewhere in
this report), and six post-freeze production-code merges without a recorded freeze-exception
approval (#293, #294, #246, #295, #362, #364) - three more than previously flagged in the Scrum
summary, since #295, #362 and the mislabeled #364 were found on review of this section.
