# Iteration 3 demo — running order and recording setup

_Owner: Raniya Shaikh · Mon Nov 30, 2026 · QA Execution Plan Rev 2 (Mon 11/30 row)_

Segments are recorded **Tue Dec 1**, stitched by Raniya **Wed Dec 2**, shown at the Sprint Review **Thu Dec 3**, confirmed **Fri Dec 4** and submitted separately from the report **Sat Dec 5** (no zip).

## 1. Running order

| #   | Segment                          | Presenter | Target    | Script                                                   | Demo user(s)                      |
| --- | -------------------------------- | --------- | --------- | -------------------------------------------------------- | --------------------------------- |
| 1   | Intro and architecture           | Raniya    | 1:00      | this file, section 4                                     | -                                 |
| 2   | Risk                             | Sesha     | 5:00      | [risk-demo-script.md](evidence/risk-demo-script.md)      | `concentrated`, `target`, `empty` |
| 3   | Tax                              | Tharun    | 5:00      | [tax-demo-script.md](evidence/tax-demo-script.md)        | `rich`, `empty`                   |
| 4   | Charts                           | Arthur    | 5:00      | `evidence/charts-demo-script.md` (to be added by Arthur) | `concentrated`, `rich`, `empty`   |
| 5   | Unified Dashboard and resilience | Raniya    | 3:00      | this file, section 4                                     | `concentrated`, `rich`, `empty`   |
| 6   | QA summary and close             | Raniya    | 1:00      | this file, section 4                                     | -                                 |
|     | **Total**                        |           | **20:00** |                                                          |                                   |

The order follows the architecture: the three feature services first, then the Dashboard, which composes them, so viewers have seen each card's source before it appears on the Dashboard.

**Overlap to trim:** the Risk script opens with the Dashboard card (0:00–0:45) and the Tax script ends with architecture and testing (3:30–4:15). Segments 1, 5 and 6 cover both, so Sesha and Tharun can either cut those parts or keep them under 30 seconds each. Each presenter decides for their own segment.

If the course sets a maximum length, Arthur confirms it at standup and we cut from segments 1 and 6 first.

## 2. One environment for every segment

All segments are recorded against the **same build**, so numbers match from segment to segment and with the report.

| Setting       | Value                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------- |
| Code          | `main` at the SHA posted in the team channel on Tue Dec 1 before the first recording (`DEMO_SHA` below) |
| Stack         | Clean demo stack: `down -v`, `up --build -d`, wait for `/api/v1/health`, `./scripts/seed-e2e-users.sh`  |
| Users         | The five seeded demo users from `docs/testing/seed-risk-demo-data.md`; no real accounts or real data    |
| Browser       | Chrome, a fresh profile or guest window, bookmarks bar hidden, no other tabs, extensions off            |
| Zoom          | 100 %                                                                                                   |
| Window        | 1920 × 1080 (or 1440 × 900 on a laptop), browser full screen                                            |
| Theme         | macOS Light, except the 15-second dark-mode clip in segment 5                                           |
| Recorder      | QuickTime Player → New Screen Recording, microphone on, record the browser window only                  |
| Notifications | Do Not Disturb on; close mail, chat and anything showing personal names                                 |
| Output        | `.mov` from QuickTime is fine; Raniya converts while stitching                                          |

```bash
git checkout main && git pull && git checkout DEMO_SHA
docker compose -f docker/docker-compose.demo.yml -f docker/docker-compose.e2e.yml down -v
docker compose -f docker/docker-compose.demo.yml -f docker/docker-compose.e2e.yml up --build -d
until curl -fsS http://localhost:3333/api/v1/health >/dev/null; do sleep 5; done
./scripts/seed-e2e-users.sh
```

Do not show a terminal with tokens, `.env.demo` or any secret on screen. The seeded demo tokens are fine to type, but do it before the recording starts where possible.

## 3. Hand-off

| What                             | Who            | When                        | Where                                                     |
| -------------------------------- | -------------- | --------------------------- | --------------------------------------------------------- |
| `DEMO_SHA` posted                | Raniya         | Tue Dec 1, before recording | team channel                                              |
| Segment files                    | Each presenter | Tue Dec 1, 8 PM             | shared drive folder `Iteration 3 demo/segments/`          |
| File name                        | -              | -                           | `NN-segment-name-presenter.mov`, e.g. `02-risk-sesha.mov` |
| Retake requests                  | Raniya         | Wed Dec 2, noon             | team channel                                              |
| Stitched demo                    | Raniya         | Wed Dec 2                   | shared drive `Iteration 3 demo/`                          |
| Final file confirmed             | Team           | Fri Dec 4                   | -                                                         |
| Submitted (separate from report) | Raniya         | Sat Dec 5                   | course submission                                         |

A segment is accepted when it runs inside its target time (±30 s), uses `DEMO_SHA`, shows no secrets or personal data, and every number spoken matches the screen.

## 4. Raniya's segments

### Segment 1 — Intro and architecture (1:00)

- Ghostfolio extension by TA Breakers: Risk, Tax, Charts and a Unified Dashboard, built as React screens inside Ghostfolio.
- One slide or the architecture diagram: React presentation tier in `libs/react-ui`, four NestJS feature services behind `/api/v1/<feature>`, Ghostfolio's data tier unchanged.
- The Dashboard service is the only one that composes the others.

### Segment 5 — Unified Dashboard and resilience (3:00)

| Time      | Show                                                                                                       |
| --------- | ---------------------------------------------------------------------------------------------------------- |
| 0:00–0:45 | `concentrated` → `/en/dashboard`: Portfolio risk, Tax and Performance cards from one request               |
| 0:45–1:30 | Same user on `/en/risk`: the Risk card matches the Risk page (Apple 88.8 %, red)                           |
| 1:30–2:00 | `rich` → `/en/dashboard`: Tax card lists the same sales as Realized gains                                  |
| 2:00–2:20 | `empty` → `/en/dashboard`: every card shows "No data yet", no errors                                       |
| 2:20–2:35 | macOS Dark → reload: React cards follow the dark theme (#342)                                              |
| 2:35–3:00 | Resilience: one failing service leaves the other cards working (integration test `dashboard-flow`, CI run) |

Do not show the portfolio total next to the Risk what-if total: they still differ by the cash amount (#355).

### Segment 6 — QA summary and close (1:00)

- Manual QA: 42 tests on a clean stack, 28 pass, 10 fail, 4 blocked; every failure fixed or owned at the Nov 25 freeze.
- CI on `main`: unit, component, integration and E2E jobs required on every PR (counts from the report, section 2.2).
- Open for next iteration: #355, #357, #354, #356, #160 / #105.

## 5. Before recording (Tue Dec 1)

Check on `DEMO_SHA`, at 100 % zoom in Chrome, and record the result in the QA log as "Dec 1 re-checks" (Docs PR that day):

- C-01: Overview chart controls visible without zooming out (#353, fixed by #295).
- C-07: drawdown card visible under the Overview chart (only if #364 is merged before `DEMO_SHA`).
- Dark mode: React cards follow macOS Dark (#342, now from #295's code).

If C-07 is not merged by Tuesday, the Charts segment shows drawdown through its own card test output instead of the Overview page.
