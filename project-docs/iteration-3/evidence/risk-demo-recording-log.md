# Risk — demo recording log

Tue Dec 1 task (Iteration 3 Sprint Plan Rev2, Phase D; QA Execution Plan Rev2 A1): record the
Risk demo segment. This log documents the readiness check and dry run, completed a day ahead of
schedule on Mon Nov 30 at the user's request. The actual screen recording is a separate, still
outstanding step — see "Outstanding" below; nothing in this log should be read as that recording
having happened.

## What this covers, and what it doesn't

This log is a **readiness check and dry run** of `risk-demo-script.md`, not a video file: capturing
actual screen-recording footage needs a person at a keyboard running screen-capture software
against the live demo environment, which this agent cannot do. Recording the actual segment, and
rehearsing it live end-to-end, are both still outstanding and need a human to run them. What
follows is what an agent can responsibly do ahead of that: re-verify, against live GitHub/CI
state, that every factual claim the script makes is still true today, so the recording session
itself is execution of an already-rehearsed-on-paper script, not discovery — it is not a
substitute for an actual live rehearsal or the recording itself.

## Dry-run verification (2026-11-30, against live GitHub/CI state)

- Script file: `project-docs/iteration-3/evidence/risk-demo-script.md`, last updated Nov 29 (PR
  #374, addressing Tharun's review).
- Seed users (`demo-risk-user-concentrated`, `-balanced`, `-empty`, `-target`, `-rich`): still
  referenced from `docs/testing/seed-risk-demo-data.md`; no change to that file since the script
  was written.
- 0:00–0:45 (dashboard card/indicators, #223/#281): both PRs still merged on main; no change.
- 0:45–2:00 (thresholds, #336/#307; target allocation, #343/#348): both still merged; the
  `updateUserSettings` permission gap for seeded demo accounts (`risk-thresholds-usability.spec.ts`)
  is unchanged — the script's local-only toggle step (no Save) is still the correct way to show
  this live without hitting `RISK_FORBIDDEN`.
- 2:00–3:30 (what-if, #362 production fix / #365 regression test): #362 is still merged; #365 is
  still open (CHANGES_REQUESTED from Tharun resolved, re-requested from Arthur and Raniya, neither
  has re-reviewed as of this check) — the script's instruction to confirm the 10,140 figure live
  rather than cite the manual retest as already complete is still the right call, since #365 isn't
  merged yet.
- 3:30–4:15 (empty/edge states, #342 dark-theme fix, R-08 keyboard nav): unchanged, still merged.
- 4:15–5:00 (wrap-up: test coverage, open items): coverage figures match `risk-test-output.md`
  (refreshed Nov 29, snapshot date 2026-11-29); open items (#365, #355) still open as stated.
- CI: `Build code` and `Demo environment` both green on the latest main commit (`d674057d`) as of
  this check.

No drift found between the script and live state. The script does not need a rewrite before
recording.

## Outstanding

- An actual live rehearsal of the script end-to-end: not done.
- Actual screen capture of the 5-minute segment: not done, needs a person.
- Once recorded, update this log with the recording's date, duration and file location, per the
  Sprint Plan's Phase D stitching step (Raniya merges the four segments on Dec 2).
