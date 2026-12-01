# Iteration 3 Scrum Notes

**Scrum Master:** Arthur Elly Lim  
**Sprint:** Iteration 3 — Frontend, Visualization, Testing and Refinement  
**Sprint window:** November 2 – December 5, 2026

## Purpose

Live evidence log for Iteration 3 Scrum ceremonies. Prefer GitHub state over memory.

For each working day, record attendance (when known), merged/open PRs, current issues, blockers, and next actions. Do not mark work done unless Definition of Done is met.

## Definition of Done Reminder

```text
GitHub issue
+ implementation/tests
+ PR + independent review
+ green CI
+ merge to main
+ evidence recorded
```

## Daily Standup Template

```markdown
## YYYY-MM-DD — Daily Standup

**Time:** (as scheduled)

### Attendance

- Sesha:
- Tharun:
- Arthur:
- Raniya:

### PR Check From Previous Working Day

- Unmerged PRs:
- Waiting for review:
- Failed CI:

### Sesha — Risk

### Tharun — Tax

### Arthur — Charts / Scrum Master

### Raniya — Architecture / QA / Dashboard

### GitHub State Readout

- Open PRs / late work / blockers:

### Evidence

- Links:
```

---

## Week 4 notes (Nov 23–27)

Direct attendance was not filed for every day. Entries below are GitHub-reconstructed around the QA plan and Charts owner deliverables.

### 2026-11-23 — Monday (usability polish + QA part 1)

**Plan:** Owner usability checklists; Raniya QA Part 1 (Risk / Tax).

**Arthur — Charts**

- Yesterday / recent: series four-state tests in flight; live journey work.
- Today: **Polish chart interactions; fix QA bugs logged today.**
  - Focus ring on range / kind / waterfall toggles (client CSS zeroed `button:focus` outline).
  - Chart-mark contrast on light theme (`#0d7377`); waterfall legend uses body text + swatch.
  - Named groups for kind toggle and waterfall breakdown.
  - Checklist: `docs/testing/charts-usability-checklist-2026-11-23.md`.
  - Regression specs on chart-wrapper, interactive-chart, chart-series-card, waterfall-card.
- PR: #338 (`fix(charts): restore the keyboard ring and chart-mark contrast`).
- Blockers: benchmark still #160; pointer readout #226.

**Team evidence:** QA Part 1 PR #345 / #340; Tax QA #339; Risk checklist #336.

### 2026-11-24 — Tuesday (QA part 2 — Charts + Dashboard)

**Plan:** Raniya QA Part 2 on Overview charts and Unified Dashboard.

**Arthur — Charts**

- QA rows C-01–C-08 logged in `docs/testing/qa-log.md`.
- Failures owned: C-01 (#353 layout clip), C-05 (#338), C-07 (#356 not mounted), C-06 shared #342.
- Passes: C-02 range, C-03 series, C-04 empty.
- BLOCKED: C-08 benchmark (#160, #105).
- Parallel: **Fix Charts QA bugs; add a regression test for each** track — empty-day fix already merged (#334); four-state component coverage (#313 / later #363); live integration journey (#327).

**Team evidence:** QA Part 2 PR #358 / #352.

### 2026-11-25 — Wednesday (regression + 6 PM freeze)

**Plan:** Re-test FAIL rows; freeze bug-fix work at 6 PM CT.

**Arthur — Charts**

- C-06 re-tested PASS with dark-theme / host fixes (#342, #295).
- C-01 / C-05 / C-07 still open or PR-open at freeze table in QA log.
- Overview scrollable host (#295) removes the vertical-centre clip that made C-01 / drawdown mount unsafe.
- Any Charts merge after 6 PM → record **late**.

**Scrum Master:** Confirm freeze table owners; no silent scope expansion on BLOCKED rows.

### 2026-11-26 — Thursday (late follow-ups)

**Arthur — Charts**

- **Last Charts bug fixes** on the integration + browser journey branch (#364):
  - Mount `DrawdownCard` under `InteractiveChart` (partial #356; waterfall stays unmounted).
  - Merge `main` for `embedded` Overview prop; forward `embedded` into drawdown.
  - E2E seed must use `authToken` for API Authorization (not `accessToken`).
  - Read Playwright response bodies immediately (`waitForApiEnvelope`) so navigation does not drop `Network.getResponseBody`.
- Reviews: Raniya approved journey intent; leave #356 open for waterfall; mark #364 late.

**Scrum Master:** Post-freeze PRs need explicit approval; keep docs honest about late status.

### 2026-11-27 — Friday (docs)

**Arthur — Charts / Scrum Master**

- **Docs only: draft the Charts section and the Scrum summary.**
  - `project-docs/iteration-3/charts-report-section.md`
  - `project-docs/iteration-3/scrum-meetings-summary.md`
  - This notes file (Week 4 filled)
  - Ensure usability checklist path referenced by QA log exists on the docs branch
- Next: chase #338; refresh notes after Sprint Review (Dec 3).

### 2026-11-30 — Sunday (late merges)

**Arthur — Charts**

- #364 merged: drawdown is under Overview, and the browser journey is on main. Late, after the November 25 freeze.
- #246 merged: `GET /api/v1/charts/benchmark-comparison` is on main. Overview still has no benchmark control.
- #368 merged: Charts report draft and this Scrum set.

**Scrum Master:** Record both merges as late. Do not close #356. The waterfall half is still unmounted.

### 2026-12-01 — Monday (demo script and evidence)

**Attendance:** not recorded.

**Arthur — Charts / Scrum Master**

- Demo script, PR list, review list, CI extract, and recording log under `project-docs/iteration-3/evidence/`.
- Report and this summary refreshed against `1eb85899f`.
- The five-minute video is not in the repository. Arthur records it and sends it to Raniya. The log says what the take has to show and what it must not claim.

---

## Open Charts tracker (as of December 1)

| Item                            | State                                          |
| ------------------------------- | ---------------------------------------------- |
| #338 keyboard / contrast        | PR open                                        |
| #353 Overview clip              | Issue open. No later C-01 retest in the QA log |
| #356 drawdown + waterfall mount | Drawdown on Overview via #364. Waterfall open  |
| #364 integration + browser E2E  | Merged November 30, late                       |
| #246 benchmark route            | Merged November 30. No Overview line           |
| #160 / #254 benchmark UI        | Still open                                     |
| #105 return comparison          | Still open                                     |
| #226 pointer readout            | Open                                           |
| Five-minute recording           | Script ready. Video not in the repo            |

Update this table when PRs merge or issues close.
