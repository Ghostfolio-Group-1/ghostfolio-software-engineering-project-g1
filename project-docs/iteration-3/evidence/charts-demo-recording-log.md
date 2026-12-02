# Charts Demonstration Recording Log

- **Presenter:** Arthur Elly Lim
- **Handoff:** Raniya, for the combined demonstration
- **Script:** `project-docs/iteration-3/evidence/charts-demo-script.md`
- **Snapshot:** December 1, 2026
- **Recording build:** `DEMO_SHA`, posted by Raniya in the team channel on Dec 1 before the first recording. Same rule as `project-docs/iteration-3/demo-running-order.md` (#380).
- **Account:** seeded `demo-risk-concentrated`. The running order also lists `demo-risk-rich` and `demo-risk-empty` for this segment.
- **Docs baseline checked on Dec 1:** `1eb85899f` (main after pull request #246). That commit is not a substitute for `DEMO_SHA`.

## Status

The five-minute Charts segment has not been recorded in this change. No video file is in the repository. This log is the shot list and the pass/fail checks for the recording. Arthur records it on `DEMO_SHA` and sends the file to Raniya.

## Before recording

- Check out `DEMO_SHA`. Use the clean demo stack and `./scripts/seed-e2e-users.sh` from the running order. Do not record a one-off user built from `libs/react-ui/integration/fixtures/portfolio.json`. That user is not on the demo stack.
- Sign in as `demo-risk-concentrated`.
- Open `/en/home` at 100% zoom and scroll to Portfolio value. If the range buttons are clipped, say that clip is still issue #353. Do not zoom out for the take.

## What the take must show

1. Max pressed, then YTD pressed.
2. Invested capital pressed, then Cash pressed. Read the cash line off the screen.
3. The drawdown card, including the max-drawdown text, still on the YTD range. Read that text. Do not quote the integration fixture.
4. One sentence that the waterfall is not on the page (#356) and that there is no benchmark line on Overview even though `GET /api/v1/charts/benchmark-comparison` is on main (#246).
5. One sentence that names the `DEMO_SHA` on screen. The six green application jobs and the Extract Locales permission failure were recorded on `1eb85899f`. Say that only if `DEMO_SHA` is that commit.

## What the take must not say

- That C-01, C-05, C-07, or C-08 passed manual QA.
- That keyboard focus is fixed. Pull request #338 is open.
- That return comparison is available. Pull request #105 is open.
- 1055, cash 0, or YTD drawdown `0.00%` from the integration fixture, unless the seeded screen shows that exact text.

## After the file exists

| Check                            | Result  |
| -------------------------------- | ------- |
| Length about five minutes        | Pending |
| Audio intelligible               | Pending |
| Range and series toggles visible | Pending |
| Drawdown card visible            | Pending |
| Open limits stated               | Pending |
| File sent to Raniya              | Pending |

Fill this table when the file is sent. Do not check the boxes in advance.
