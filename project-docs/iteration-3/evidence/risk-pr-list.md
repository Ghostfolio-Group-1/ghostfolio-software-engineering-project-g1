# Risk — merged PR list (evidence)

Mon Nov 30 task (Iteration 3 Sprint Plan Rev2 Section 5): PR-list evidence for the demo script
and report. Generated from `gh pr list --state merged --author sesha456 --limit 200` (the
earlier draft used the default page size and missed 21 older PRs — this is the full account
history). Drafted ahead of schedule on Nov 27; refreshed Nov 29 after Tharun's #374 review to
cover the full 200-item list and current merge states.

Snapshot date: 2026-11-29. 51 merged PRs authored by `sesha456` as of this snapshot.

| #    | Merged     | Title                                                                                       |
| ---- | ---------- | ------------------------------------------------------------------------------------------- |
| #2   | 2026-09-16 | docs: define portfolio health score data model                                              |
| #3   | 2026-09-16 | docs: fix formatting and byline casing in x-ray notes                                       |
| #5   | 2026-09-17 | spec concentration formula for stock, sector, country, and currency                         |
| #8   | 2026-09-18 | spec volatility estimate and cash allocation scoring logic                                  |
| #14  | 2026-09-26 | risk module specs: uml, thresholds, what-if, wireframe and api contract                     |
| #17  | 2026-09-30 | risk: peer review, diagram corrections, design-architecture and retrospective docs          |
| #27  | 2026-09-30 | file github issues for every risk sub-feature                                               |
| #44  | 2026-10-02 | docs: risk issue plan update for sprint planning day                                        |
| #51  | 2026-10-05 | [Risk] Single-stock concentration rule                                                      |
| #71  | 2026-10-06 | [Risk] Sector + country concentration rules                                                 |
| #78  | 2026-10-07 | fix(export): include withholdingTax in export.service.ts activity map                       |
| #77  | 2026-10-09 | [Risk] Currency + asset-class exposure calculators                                          |
| #88  | 2026-10-09 | [Risk] ExposureService: combine concentration + exposure into RiskSummary                   |
| #91  | 2026-10-09 | [Risk] Volatility input model: returns series + standard-deviation function                 |
| #102 | 2026-10-13 | [Risk] CashAllocationRule.evaluate() with scoring bands                                     |
| #95  | 2026-10-16 | [Risk] VolatilityRule.evaluate(settings) against band thresholds                            |
| #108 | 2026-10-16 | [Risk] TargetDeviationRule + TargetAllocation input (no-op with no target set)              |
| #113 | 2026-10-16 | [Risk] HealthScoreCalculator.calculate(results, weights)                                    |
| #119 | 2026-10-16 | [Risk] WarningThreshold model with defaults and validation                                  |
| #125 | 2026-10-21 | [Risk] Threshold engine: rule results to warnings with severity                             |
| #130 | 2026-10-21 | refactor(risk): standardize get*/calculate* verb naming across risk services                |
| #138 | 2026-10-22 | [Risk] What-if: shocked-copy health score diffing engine                                    |
| #144 | 2026-10-22 | [Risk] Volatility cache refresh job (covariance matrix, Redis, TTL)                         |
| #179 | 2026-10-31 | docs(report): fill section 4 GitHub collaboration and version-control audit                 |
| #181 | 2026-10-31 | docs(report): refresh counts after #179 merged into main                                    |
| #182 | 2026-10-31 | Oct 31 GitHub cleanup: close stale issues/PRs, refresh Section 4                            |
| #185 | 2026-10-31 | Fix PR/issue count wording in report evidence-rule paragraph                                |
| #191 | 2026-11-02 | docs(iteration-3): log Nov 2 issue-work-only day                                            |
| #193 | 2026-11-03 | feat(risk): add GET /risk/score route                                                       |
| #211 | 2026-11-04 | feat(risk): add RiskDashboardCard with loading/error/empty states                           |
| #213 | 2026-11-05 | feat(risk): wire RiskDashboardCard to GET /risk/score and /risk/concentration               |
| #223 | 2026-11-06 | feat(risk): add red/yellow/green indicator components                                       |
| #222 | 2026-11-07 | feat(risk): add remaining Risk API routes (thresholds, target-allocation, warnings)         |
| #235 | 2026-11-09 | fix(risk): import ConfigurationModule into RiskModule                                       |
| #225 | 2026-11-11 | test(risk): test plan, demo seed data, and a validateThresholds bug fix                     |
| #260 | 2026-11-11 | feat(client): mount the Risk dashboard through gf-react-host                                |
| #265 | 2026-11-11 | fix(client): critical - gf-react-host silently breaks every mounted screen                  |
| #271 | 2026-11-12 | feat(risk): add demo-risk-user-rich with a large varied portfolio                           |
| #280 | 2026-11-12 | feat(risk): add a Risk tab inside the Portfolio section's nav                               |
| #281 | 2026-11-12 | fix(risk): wire /risk/concentration severity to the threshold engine                        |
| #282 | 2026-11-12 | feat(risk): complete the Risk feature UI (what-if, warnings, target allocation, thresholds) |
| #287 | 2026-11-15 | test(risk): close page-level error-coverage gaps in the Nov 12 screens                      |
| #299 | 2026-11-16 | test(risk): boundary-value unit tests for severity and what-if drop                         |
| #307 | 2026-11-17 | test(risk): exercise the threshold row Active-toggle-off path                               |
| #317 | 2026-11-19 | test(risk): UI <-> API <-> service <-> data integration for what-if and indicators          |
| #320 | 2026-11-20 | test(risk): browser E2E for the full Risk-dashboard-to-what-if journey                      |
| #330 | 2026-11-23 | docs(risk): Week 3 check - full-suite run, README Testing section                           |
| #336 | 2026-11-24 | fix(risk): usability pass - label/contrast fixes, Customized badge polish                   |
| #348 | 2026-11-24 | fix(risk): correct unlabelled scores and wrong target-allocation wording                    |
| #362 | 2026-11-27 | fix(risk): last bug-fix-day fixes - Active label spacing + cash double-count                |
| #372 | 2026-11-28 | docs(risk): draft Risk section of the report from merged PRs and QA log                     |

Not every row above is a Risk feature PR: #2/#3/#5/#8/#14/#17/#27/#44 are the earliest Risk
design/spec/retrospective docs (before code existed); #78 is an unrelated Tax/export bug fix
authored by the same account; #179/#181/#182/#185/#191 are Section-4 GitHub-audit docs PRs.
They are kept here for a complete, honest account history rather than cherry-picked to look
more Risk-heavy than it is.

**Not yet merged** (tracked separately, not counted in the 51 above):

- #365 — test(risk): confirm what-if inherits the #323 cash-exclusion fix. Open, awaiting
  Arthur's post-freeze approval and Raniya's QA-log confirmation.
- #351 — Risk UI redesign (closes #350). Open, presentational only.
