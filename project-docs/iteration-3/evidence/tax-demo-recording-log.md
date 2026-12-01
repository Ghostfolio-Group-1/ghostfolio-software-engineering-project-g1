# Tax Demonstration Recording and Verification Log

## 1. Recording Information

| Item                     | Details                            |
| ------------------------ | ---------------------------------- |
| Presenter                | Tharun Swaminathan                 |
| Project                  | Ghostfolio Extension - TA Breakers |
| Iteration                | 3                                  |
| Scheduled recording date | December 1, 2026                   |
| Target duration          | Five minutes                       |
| Tracking issue           | #381                               |
| Script                   | tax-demo-script.md                 |
| Recording status         | Pending                            |
| Delivery to Raniya       | Pending                            |

This document records verified demonstration preparation separately from
actual rehearsal, recording and delivery.

## 2. Repository and CI Verification

On December 1, 2026, the local documentation worktree was synchronized
with main commit `1eb85899f`.

The working tree was clean before the documentation branch was created.

| Workflow          | Run ID      | Result |
| ----------------- | ----------- | ------ |
| Build Code        | 46537110590 | PASS   |
| Demo Environment  | 46537110610 | PASS   |
| Daily PR Fallback | 46637136669 | PASS   |
| Extract Locales   | 46537110607 | FAIL   |

The core application build and demonstration workflows passed.

The Extract Locales failure was independently confirmed in GitHub
Actions job `142265878037`. GitHub Actions was not permitted to
create or approve pull requests.

This repository automation permission failure is separate from
the successful application build and testing workflows.

CI evidence:

- [Build Code](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46537110590)
- [Demo Environment](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46537110610)
- [Daily PR Fallback](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46637136669)
- [Extract Locales](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46537110607)

## 3. Local Demonstration Environment

| Component                    | Verified status   |
| ---------------------------- | ----------------- |
| Local source baseline        | 1eb85899f         |
| Running Docker image         | 14ce62131c80      |
| Docker image creation date   | November 18, 2026 |
| Exact image source commit    | Unverified        |
| Ghostfolio container         | Healthy           |
| PostgreSQL container         | Healthy           |
| Redis container              | Healthy           |
| API health endpoint          | HTTP 200 OK       |
| Persistent database volume   | Preserved         |
| Application image backup tag | Created           |
| PostgreSQL database backup   | Created           |
| Database archive readability | Verified          |
| Full database restoration    | Not performed     |

The running Docker image predates several merged presentation fixes.
Consequently, local browser observations must not be represented as
verification of the latest main commit.

The previous application image was retained using a backup tag.
A separate PostgreSQL custom-format archive of 85,384 bytes was
created on December 1 and its table of contents was read successfully
using pg_restore.

The database archive is retained privately outside the Git repository.

Available Windows memory remained limited during preparation.
A fresh local Docker rebuild was deferred because of resource
constraints and the previous build interruption.

## 4. Synthetic Portfolio Verification - November 30

A synthetic USD portfolio was created using live application APIs.

| Activity type | Count |
| ------------- | ----: |
| BUY           |     5 |
| SELL          |     3 |
| DIVIDEND      |     3 |
| Total         |    11 |

The portfolio contains three synthetic assets, identified here as
Alpha, Beta and Gamma.

### 4.1 FIFO Tax Lots

| Asset                      | Original quantity | Consumed | Remaining | Status             |
| -------------------------- | ----------------: | -------: | --------: | ------------------ |
| Alpha - first acquisition  |                10 |       10 |         0 | CLOSED             |
| Alpha - second acquisition |                10 |        2 |         8 | PARTIALLY_CONSUMED |
| Beta - first acquisition   |                20 |        5 |        15 | PARTIALLY_CONSUMED |
| Beta - second acquisition  |                10 |        0 |        10 | OPEN               |
| Gamma                      |                15 |        5 |        10 | PARTIALLY_CONSUMED |

The live API returned five FIFO acquisition lots, including one
fully consumed lot.

Four lots retained nonzero remaining quantities.

Preliminary browser verification confirmed that the closed Alpha
lot appeared when the All lots filter was selected.

Exact browser row counts were not independently confirmed.

### 4.2 Realized Gains

All monetary amounts are in USD.

| Asset | Proceeds | FIFO basis | FIFO gain | Average Cost basis | Average Cost gain |
| ----- | -------: | ---------: | --------: | -----------------: | ----------------: |
| Alpha |     2160 |       1280 |       880 |               1440 |               720 |
| Beta  |      450 |        250 |       200 |                300 |               150 |
| Gamma |      850 |       1000 |      -150 |               1000 |              -150 |
| Total |     3460 |       2530 |       930 |               2740 |               720 |

Both calculation methods returned the expected financial results.

The difference in total realized gains was USD 210.

Preliminary browser observations confirmed the individual disposal
results for both calculation methods.

### 4.3 Dividend Withholding

All monetary amounts are in USD.

| Asset | Gross dividend | Withholding | Net dividend |
| ----- | -------------: | ----------: | -----------: |
| Alpha |             20 |           3 |           17 |
| Beta  |             30 |           0 |           30 |
| Gamma |             20 | Unavailable |  Unavailable |

The live API and preliminary browser observations distinguished
known withholding, explicitly zero withholding and unknown withholding.

Unknown withholding was not incorrectly represented as zero.

### 4.4 Yearly Summary

| Metric                        |        FIFO | Average Cost |
| ----------------------------- | ----------: | -----------: |
| Gross disposal proceeds (USD) |        3460 |         3460 |
| Disposal cost basis (USD)     |        2530 |         2740 |
| Realized gains (USD)          |         930 |          720 |
| Disposal fees (USD)           |           0 |            0 |
| Gross dividends (USD)         |          70 |           70 |
| Total withholding             | Unavailable |  Unavailable |
| Total net dividends           | Unavailable |  Unavailable |
| Disposal count                |           3 |            3 |
| Dividend count                |           3 |            3 |
| Completeness                  |  Incomplete |   Incomplete |

Both yearly-summary API responses returned the diagnostic
`UNKNOWN_DIVIDEND_WITHHOLDING`.

This was the expected result because one dividend did not have a
recorded withholding amount.

The FIFO yearly summary and its incomplete-data warning were
observed in the browser.

The Average Cost yearly-summary values were verified through the API;
separate browser confirmation remains pending.

## 5. Preliminary Visual QA

Nine preliminary screenshots were retained locally on November 30.

The screenshots cover the Overview and four Tax views, including
lot filtering, accounting-method switching, dividend withholding
and the FIFO yearly summary.

These screenshots were collected using the November 18 Docker image.
They are not final current-build screenshots.

| Verification                           | Status                       |
| -------------------------------------- | ---------------------------- |
| Four Tax views accessible              | Preliminary PASS             |
| Closed FIFO lot visible under All lots | Preliminary PASS             |
| Exact browser lot counts               | Pending                      |
| FIFO realized-gain values              | Preliminary PASS             |
| Average Cost realized-gain values      | Preliminary PASS             |
| Known, zero and unknown withholding    | Preliminary PASS             |
| FIFO yearly-summary totals and warning | Preliminary PASS             |
| Average Cost yearly-summary API        | PASS on older image          |
| Average Cost yearly-summary browser    | Pending                      |
| Latest monetary-formatting fix         | Pending current-build retest |
| Latest Overview layout fix             | Pending current-build retest |
| Exact mobile-width verification        | Pending                      |
| Controlled API failure and retry       | Pending                      |
| Browser CSV/PDF downloads              | Blocked                      |

## 6. Cross-Module Observations

PR #294 introduced withholding-tax entry and editing in the
Activities interface, withholding-column sorting and save-error
handling. This is Arthur's contribution to the shared activity
workflow.

PR #293 introduced carry-forward handling for missing end-date
market prices.

Both PRs are merged into the December 1 source baseline, but their
behavior has not been manually retested in the local demonstration
environment.

During synthetic-data preparation, the bulk-import dry run did not
retain supplied dividend withholding amounts.

Dividend activities were therefore created through the activity API,
which successfully retained known, zero and unknown withholding values.

The bulk-import observation does not establish that PR #294 fixes
that separate import behavior.

## 7. Outstanding Implementation Limitations

- Issue #190: authenticated browser CSV/PDF download workflow.
- Issue #242: dedicated tax-relevance UI filtering.
- Issue #155: complete engine-to-export trace integration.
- Issue #337: outstanding manual QA verification.
- Average Cost acquisition lots are not exposed by the tax-lot API.

Backend CSV and PDF generation services are implemented and tested.
Their existence does not establish browser-download availability.

## 8. Recording Completion Checklist

- [x] Demonstration script revised.
- [x] Synthetic portfolio numerical results verified on November 30.
- [x] Preliminary screenshots collected.
- [x] December 1 repository baseline and CI verified.
- [x] Existing application image and database backed up.
- [ ] Current demonstration build verified.
- [ ] Final visual smoke checks completed.
- [ ] Timed rehearsal completed.
- [ ] Five-minute demonstration recorded.
- [ ] Recording playback and audio quality checked.
- [ ] Recording delivered to Raniya.
- [ ] Delivery acknowledged.

## 9. Final Recording Details

| Item                               | Status  |
| ---------------------------------- | ------- |
| Actual recording date              | Pending |
| Verified application source commit | Pending |
| Actual duration                    | Pending |
| Recording filename                 | Pending |
| Playback verification              | Pending |
| Delivery date                      | Pending |
| Recipient acknowledgment           | Pending |

## 10. Current Conclusion

Demonstration preparation is supported by verified numerical results,
historical automated tests, preliminary browser observations and
successful core CI workflows.

Current-build manual verification, timed rehearsal, actual recording
and delivery remain outstanding.

Issue #381 must remain open until its acceptance criteria are satisfied.
