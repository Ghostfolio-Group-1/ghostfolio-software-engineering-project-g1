# Scrum Meetings Summary — Iteration 3

**Scrum Master:** Arthur Elly Lim  
**Iteration:** 3 — Frontend, Visualization, Testing and Refinement  
**Sprint window:** November 2 – December 5, 2026 (Week 4 record, refreshed December 1 against `1eb85899f`)  
**Handover source:** `project-docs/iteration-2/retrospective-summary.md` (Iteration 3 Scrum Master = Arthur)

## 1. Scrum Process

Iteration 3 kept the Iteration 2 Definition of Done:

```text
GitHub issue
+ implementation/tests
+ pull request
+ independent review
+ green CI
+ merge to main
+ recorded evidence
```

Ceremony expectations from the Iteration 3 sprint plan (Rev 2) included weekday standups, mid-sprint checks, Manual QA **Nov 23–25**, a **6 PM Nov 25** bug-fix freeze, Sprint Review, and final report work through early December.

Arthur’s Scrum Master actions from the Iteration 2 retrospective:

- clear stale/open PRs;
- require review + green CI before merge;
- keep PRs small and issue-linked;
- reconcile issue state after merge;
- maintain Scrum notes (attendance, current issue, blockers, merged PRs, next actions).

## 2. Evidence Classification

Same three classes as Iteration 2:

1. **Direct meeting evidence** — completed notes, attendance, screenshots.
2. **Team-provided scheduling evidence** — shortened/cancelled meetings for academic reasons.
3. **GitHub-reconstructed evidence** — issues, PRs, reviews, CI, merges when notes are incomplete.

This Week 4 section relies primarily on GitHub-reconstructed evidence plus the shared QA log. Exact spoken dialogue is not reconstructed.

## 3. Week structure (high level)

| Week | Calendar  | Focus                                                   |
| ---- | --------- | ------------------------------------------------------- |
| 1    | Nov 2–8   | React hosts, Charts range/series hooks, Tax/Risk wiring |
| 2    | Nov 9–15  | Drawdown/waterfall React cards; dashboard charts card   |
| 3    | Nov 16–22 | Live integration / E2E expansion; numeric chart tests   |
| 4    | Nov 23–27 | Manual QA, polish, freeze, late follow-ups, docs        |

Earlier weekday detail lives in `project-docs/iteration-3/daily-log/` (Sesha-focused Nov 2–9) and in feature PR history. The remainder of this file concentrates on **Week 4**, which owned QA and freeze.

---

## 4. Week 4 — November 23–27

### 4.1 Planned checkpoints

| Date              | Plan item                                  | Evidence used                                                   |
| ----------------- | ------------------------------------------ | --------------------------------------------------------------- |
| Mon Nov 23        | Module usability checklists (each owner)   | Risk #336, Tax #339, Charts checklist path (#338)               |
| Mon–Tue Nov 23–24 | QA pass parts 1–2                          | QA log PRs #345 / #358                                          |
| Wed Nov 25        | Regression run before 6 PM freeze          | QA log “Regression run”; #342 / #295                            |
| Thu–Fri Nov 26–27 | Late merges only with Scrum approval; docs | Charts draft #368; Tax report #367; #364 still open that Friday |

### 4.2 Charts work logged this week

The Charts owner’s Week 4 titles (as shipped or opened):

| Theme                                               | What happened                                                                                              | PR / issue                                            |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Polish chart interactions; fix QA bugs logged today | Focus ring, named groups, chart-mark / waterfall text contrast; checklist + component regressions          | #338                                                  |
| Fix Charts QA bugs; add a regression test for each  | Empty-day-before-first-buy = 0 (+ tests); four-state chart views; live journey                             | #334, #313/#363, #327                                 |
| Last Charts bug fixes; Week 4 Scrum notes           | Overview layout/`embedded` via #295; drawdown mount + browser E2E; authToken / response-body E2E hardening | #295, #353, #356, #364 (merged Nov 30, late)          |
| Docs only: Charts section + Scrum summary           | This documentation set                                                                                     | charts-report-section.md + this file + scrum-notes.md |

### 4.3 Cross-feature freeze snapshot (from QA log)

At the Wed Nov 25 freeze readout:

- C-06 dark theme: **PASS** after #342 / #295.
- C-01, C-05, C-07: still open or PR-open for Arthur at the freeze readout (#353, #338, #356).
- C-08 benchmark: **BLOCKED** on #160 / #105 at that readout. The benchmark GET later landed in #246. The Overview line did not.
- Risk R-07 / R-04: closed. Tax T-07: #349 merged at 4:07 PM CT on Nov 25, before the 6 PM freeze. It merged after the regression run. That is not a late merge. The QA log does not record a manual retest of that fix. Dashboard D-02 / D-07 / X-02: still open for Raniya (shared with feature owners where noted).

Work merged after 6:00 PM CT on Nov 25 is **late**. Times below are Chicago time, taken from the merge timestamps on main.

| When (CT)        | PR   | What landed                                                           |
| ---------------- | ---- | --------------------------------------------------------------------- |
| Nov 25, 7:02 PM  | #363 | Chart view tests                                                      |
| Nov 25, 7:03 PM  | #313 | Chart view tests                                                      |
| Nov 25, 7:04 PM  | #295 | Production: Overview host and OS theme. Merged by Raniya              |
| Nov 25, 7:09 PM  | #346 | Daily PR / Week 3 test report                                         |
| Nov 25, 7:33 PM  | #360 | Regression run and #342 regression tests                              |
| Nov 26, 9:41 PM  | #362 | Production: Risk label spacing and cash double-count. Merged by Sesha |
| Nov 27, 3:03 PM  | #367 | Tax report draft                                                      |
| Nov 28, 12:26 AM | #372 | Risk report draft                                                     |
| Nov 28, 11:40 PM | #370 | Architecture, testing, and QA report draft                            |
| Nov 29, 3:01 PM  | #374 | Risk demo script and evidence                                         |
| Nov 29, 8:03 PM  | #376 | Tax demo script and evidence                                          |
| Nov 30, 5:02 PM  | #293 | Production. Freeze exception, below                                   |
| Nov 30, 5:02 PM  | #294 | Production. Freeze exception, below                                   |
| Nov 30, 5:07 PM  | #364 | Charts browser journey and drawdown mount                             |
| Nov 30, 5:08 PM  | #368 | Charts report draft and this summary                                  |
| Nov 30, 5:29 PM  | #246 | Production. Freeze exception, below                                   |

#295 and #362 also change production code. They are in the late table. This note does not give them a separate exception row.

**Freeze exceptions.** The Nov 25 rule does not allow production-code changes after 6:00 PM, including when a pull request already has a normal review. These three are the exceptions called out for that rule. A code-review approval is not the same thing as a freeze waiver. None of these pull requests contains a comment that records a separate freeze-exception approval.

| PR   | Change                                                    | Code review on the PR              | What is not on the PR                                             |
| ---- | --------------------------------------------------------- | ---------------------------------- | ----------------------------------------------------------------- |
| #293 | Carry forward a missing end-date price                    | Raniya approved Nov 14             | No freeze-exception approval. Arthur merged it Nov 30, 5:02 PM CT |
| #294 | Record dividend withholding and sort unknown amounts last | Raniya approved Nov 17             | No freeze-exception approval. Arthur merged it Nov 30, 5:02 PM CT |
| #246 | `GET /charts/benchmark-comparison`                        | Raniya approved Nov 30, 5:29 PM CT | No freeze-exception approval. Arthur merged it Nov 30, 5:29 PM CT |

### 4.4 Scrum Master observations (Week 4)

**Strengths**

- Shared QA log with per-row issue links made freeze decisions evidence-based.
- Independent review still blocked weak regressions (example: Tax peer review on Risk what-if #365).
- Charts kept BLOCKED annotations for benchmark/return instead of inventing UI.

**Problems**

- Direct daily standup notes for Iteration 3 were thinner than repository evidence (same weakness as Iteration 2).
- Charts still had open PRs at freeze (#338, #364) and a partial #356 (drawdown vs waterfall).
- Overview layout bug (C-01) depended on host work (#295) as well as Charts-owned mount decisions.

**Next actions into final week**

1. #364 is merged. #338 is still open.
2. Leave #356 open until waterfall is mounted, or split waterfall into its own issue.
3. Refresh this summary after the December 3 Sprint Review.
4. Do not claim return comparison or waterfall HTTP as done on `main`. The benchmark GET is done. The benchmark line on Overview is not.

---

## 5. Scrum Evidence Limitation

Iteration 3 has strong implementation and QA-log evidence. Direct attendance sheets for every weekday standup are incomplete in-repo.

Reporting rule (unchanged from Iteration 2):

```text
Development completion: GitHub + tests + CI + merges
Meeting scheduling: team-provided when noted
Attendance: only when direct evidence exists
Spoken discussion: not invented from GitHub
```

Live note template and Week 4 day stubs: `project-docs/iteration-3/scrum-notes.md`.

---

## 6. Summary

Iteration 3 moved every feature into React hosts with multi-layer tests and a coordinated Nov 23–25 QA window. Arthur served as Scrum Master while finishing Charts UI, tests, polish, and freeze follow-ups.

Week 4 closed the manual QA window and fixed several Charts defects with regression tests. On November 30, #364 put drawdown on Overview. #246 added the benchmark comparison route and is recorded as a freeze exception in section 4.3. Return comparison, the waterfall route, the keyboard ring, and a confirmed C-01 retest were still open on December 1. The five-minute recording uses `DEMO_SHA` and `demo-risk-concentrated`.

The December 1 Charts demo script, recording log, PR list, review list, and CI log extract are in `project-docs/iteration-3/evidence/`. The video itself is not in the repository.

## 7. November 30 – December 1

GitHub-reconstructed. Attendance was not written down.

| Item                                                     | State on December 1                                                                            |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| #364 drawdown mount and browser E2E                      | Merged November 30, 5:07 PM CT. Late. See the list in section 4.3                              |
| #246 benchmark comparison route and series legend        | Merged November 30, 5:29 PM CT. Freeze exception in section 4.3. No Overview benchmark control |
| #368 Charts report draft and this summary                | Merged November 30. Report revised December 1 in the follow-up docs change                     |
| #338 keyboard ring                                       | Still open                                                                                     |
| #353 Overview clip                                       | Still open. No new manual retest in the QA log                                                 |
| #356 waterfall                                           | Still open. Drawdown half is on Overview                                                       |
| #105 return comparison, #226 pointer readout, #160, #254 | Still open                                                                                     |
| CI on `1eb85899f`                                        | Six application jobs passed. Extract Locales run 46537110607 failed                            |
| Five-minute recording                                    | Script written. Video not recorded in the repository                                           |
