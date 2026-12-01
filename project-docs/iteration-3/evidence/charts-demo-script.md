# Charts - Five-Minute Demonstration

- **Presenter:** Arthur Elly Lim
- **Project:** Ghostfolio Extension - TA Breakers
- **Evidence snapshot:** December 1, 2026
- **Duration:** Five minutes
- **Build:** `DEMO_SHA`, the commit Raniya posts in the team channel on Dec 1 before the first recording. Same stack as `project-docs/iteration-3/demo-running-order.md` (#380). Do not record against a different checkout.
- **Page:** `/en/home` (Overview), Portfolio value section. Browser at 100% zoom.
- **Account:** seeded `demo-risk-concentrated` (`demo-risk-user-concentrated` in `docs/testing/seed-risk-demo-data.md`). The running order also allows `demo-risk-rich` and `demo-risk-empty` in this segment. The integration fixture user is not on the demo stack. Do not quote its totals (1055, cash 0, YTD drawdown `0.00%`). Read every number off the screen.

### 0:00-0:30 | Introduction

**Action:** Sign in and open Overview. Scroll to the Portfolio value section. Leave the Max range pressed.

My contribution is the Charts module, and I am the Iteration 3 Scrum Master. The Nest API serves portfolio value, invested capital, cash, and drawdown. The React screen only chooses the range and the series kind. It does not recompute the line.

### 0:30-1:30 | Range

**Action:** Point at the Max button (`aria-pressed` true). Then click YTD. Show Max go unpressed and YTD go pressed. The chart stays inside the card, with no host error.

Max starts the day before the first buy at 0, then follows the holdings. That empty day is value 0, not the first buy's market value. YTD uses the same shared range contract as `GET /api/v1/charts/series`. The server picks the granularity.

### 1:30-2:30 | Series kind

**Action:** Click Invested capital, then Cash. After each click, that button is pressed and Portfolio value is not.

Invested capital is the capital still in the holdings. Read the cash line off the screen. A flat zero is a real zero, not a missing series. Overview mounts the chart with `embedded`, so the "Showing …" label is hidden. The pressed toggle is the label to point at.

### 2:30-3:20 | Drawdown

**Action:** Show the drawdown card under the line. It stays on the YTD range after the kind toggles. Read the max-drawdown text.

Drawdown comes from `GET /api/v1/charts/drawdown`. Read the max-drawdown text on the card. Do not substitute a figure from the integration fixture.

The contribution waterfall is not on this page. `WaterfallCard` calls `GET /api/v1/charts/waterfall`, and `ChartsController` does not expose that route. Issue #356 stays open for that half.

### 3:20-4:10 | What is not on the page

**Action:** Stay on Overview. Do not open a benchmark or return-comparison screen. None is mounted.

`GET /api/v1/charts/benchmark-comparison` is on main as of pull request #246. The Overview chart does not call it, so there is no benchmark line to show. Pull requests #160 and #254 are still open. Total return versus price return is still open pull request #105, and there is no React screen for it.

Also still open, so do not call them fixed on camera: keyboard focus ring (#338), the Overview clip at 100% zoom (#353), and pointer readout (#226). Stay at 100% zoom. If the range buttons are clipped, say that is still #353 and keep going. Do not zoom out for this take.

### 4:10-5:00 | Tests and close

**Action:** Leave the chart on screen.

The recording build is `DEMO_SHA`, not a fixture checkout. On main `1eb85899f` (after #246), the six application jobs passed: build, lint, unit, component, integration, and browser end-to-end. The browser job recorded 15 passing tests, including this Overview walk: open chart, change range, toggle series, drawdown. Extract Locales failed on a pull-request permission error. That is not a chart calculation failure. Say the `DEMO_SHA` you actually recorded if it is not `1eb85899f`.

I also kept the Iteration 3 Scrum record. Thank you.
