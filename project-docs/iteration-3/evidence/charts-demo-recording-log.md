# Charts Demonstration Recording Log

- **Presenter:** Arthur Elly Lim
- **Handoff:** Raniya, for the combined demonstration
- **Script:** `project-docs/iteration-3/evidence/charts-demo-script.md`
- **Snapshot:** December 1, 2026
- **Baseline the script was checked against:** `1eb85899f` (main after pull request #246)

## Status

The five-minute Charts segment has not been recorded in this change. No video file is in the repository. This log is the shot list and the pass/fail checks for the recording. Arthur records it and sends the file to Raniya.

## Before recording

- Use a current `main` build, or write down the commit if the demo image is older.
- Sign in as a user who already has a buy. The script's 1055 / cash 0 / YTD drawdown `0.00%` figures apply only to `libs/react-ui/integration/fixtures/portfolio.json`.
- Open `/en/home` and scroll to Portfolio value. If the range buttons are clipped at 100% zoom, zoom out and say that clip is still issue #353.

## What the take must show

1. Max pressed, then YTD pressed.
2. Invested capital pressed, then Cash pressed. On the fixture, say cash is 0. On any other user, read the screen.
3. The drawdown card, including the max-drawdown text, still on the YTD range.
4. One sentence that the waterfall is not on the page (#356) and that there is no benchmark line on Overview even though `GET /api/v1/charts/benchmark-comparison` is on main (#246).
5. One sentence on the six green application jobs on `1eb85899f`, and that Extract Locales failed on permissions.

## What the take must not say

- That C-01, C-05, C-07, or C-08 passed manual QA.
- That keyboard focus is fixed. Pull request #338 is open.
- That return comparison is available. Pull request #105 is open.
- A fixture total that the screen does not show.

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
