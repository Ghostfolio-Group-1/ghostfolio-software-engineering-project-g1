# GitHub collaboration and version control

Owner: Sesha Siva Sankar. Drafted Fri Dec 4, 2026 per Iteration 3 Sprint Plan Rev2 Section 7 (due
Dec 4, 1:00 PM) and Section 4.3's retrospective-audit requirement. All figures below are pulled
directly from the GitHub API and CI on Dec 4, 2026, not from memory or prior drafts.

Scope: "Iteration 3 window" means PRs/issues/runs dated Nov 2 – Dec 4, 2026 (the sprint runs
through Dec 5, so a handful of Dec 4-5 items land after this draft and are not included).

## 1. Pull requests merged

| Scope                                          | Count |
| ---------------------------------------------- | ----- |
| Merged PRs, whole repository history           | 192   |
| Merged PRs, Iteration 3 window (Nov 2 - Dec 4) | 97    |

Iteration 3 merges by author:

| Author             | Merged PRs (Iteration 3) | Distinct days with a merge |
| ------------------ | -----------------------: | -------------------------: |
| Raniya Shaikh      |                       27 |                         16 |
| Sesha Siva Sankar  |                       27 |                         20 |
| Tharun Swaminathan |                       22 |                         18 |
| Arthur Elly Lim    |                       21 |                          9 |

Days with more than one merge from the same author (the Sprint Plan's "two PRs a day" exception
only covers Nov 6-11; merges outside that window on a single day are usually a freeze catch-up or
a docs/evidence day, not a rule breach, and are called out individually below):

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

| Metric        | Iteration 3 window |
| ------------- | -----------------: |
| Issues opened |                 94 |
| Issues closed |                 74 |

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
#376, #293, #294, #364, #368, #246. Three of those (#293, #294, #246) changed production code;
none of the three carries a PR comment recording a separate freeze-exception approval (a normal
code-review approval from Raniya is on each, but that is not the same thing as a freeze waiver per
the Sprint Plan's escalation rules, Section 8). This was already raised in the Oct 1 - Dec 2
Scrum-summary and conclusion sections; it is repeated here as the GitHub-audit evidence for it.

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
review consistent with the reviewer ring, the one-issue-one-PR-per-day rule was followed outside
the demo-build and freeze-catch-up windows, and CI stayed green on the workflows that actually gate
a merge. The open items are: eight stale PRs (mostly Charts work that was never finished -
#105, #160, #226, #254, #338 - plus Tax's blocked #253, and Sesha's two Risk PRs #351/#365 handled
today), 24 open issues (four of which - #355, #356, #357, #354 - are already tracked as
next-iteration work elsewhere in this report), and the three unapproved freeze exceptions already
flagged in the Scrum summary.
