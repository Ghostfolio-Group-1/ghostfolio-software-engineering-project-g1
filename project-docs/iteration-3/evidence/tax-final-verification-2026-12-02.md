# Tax Final Report Verification - December 2, 2026

- **Contributor:** Tharun Swaminathan
- **Team:** TA Breakers
- **Iteration:** 3
- **Tracking issue:** #385
- **Previous documentation PR:** #382
- **Scope:** Final documentation and evidence verification

## 1. Objective

Complete the December 2 Tax report verification required by
Iteration 3 Sprint Plan Revision 2, Phase D.

This audit checks report claims against merged pull requests,
outstanding issues, verified CI results and existing financial
verification evidence.

No production-code changes are included.

## 2. Repository Verification

| Item                                      | Verified value  |
| ----------------------------------------- | --------------- |
| December 2 main baseline                  | 005e3fbd0       |
| Confirmed DEMO_SHA                        | 1eb8589         |
| Previous Tax documentation PR             | #382            |
| Previous PR status                        | Merged          |
| Working tree before branch creation       | Clean           |
| Files changed since DEMO_SHA              | 13              |
| Application source changes since DEMO_SHA | None identified |

The local main branch was synchronized successfully through a
fast-forward pull on December 2.

The changes between DEMO_SHA and the December 2 source baseline
were restricted to project documentation.

Application source equivalence does not establish the provenance
of a previously built Docker image.

## 3. Previous Documentation PR Verification

PR #382 finalized the December 1 Tax report revision and
demonstration preparation documentation.

| Item                      | Result                   |
| ------------------------- | ------------------------ |
| PR                        | #382                     |
| Head commit               | b01319044                |
| Independent approval      | December 1, 17:43:50 UTC |
| Merge time                | December 1, 17:44:03 UTC |
| Build Code workflow       | PASS                     |
| Demo Environment workflow | PASS                     |
| Docker Image CD workflow  | PASS                     |

Supporting evidence:

- [PR #382](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/pull/382)
- [Build Code](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46701759050)
- [Demo Environment](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46701758741)
- [Docker Image CD](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46701758539)

## 4. December 2 CI Verification

Main baseline: `005e3fbd0`.

| Job               | Job ID       | Result |
| ----------------- | ------------ | ------ |
| Lint and format   | 143261467035 | PASS   |
| Unit tests        | 143261467276 | PASS   |
| Build             | 143261467417 | PASS   |
| Component tests   | 143261467475 | PASS   |
| Integration tests | 143261466268 | PASS   |
| Browser E2E tests | 143261466522 | PASS   |
| Extract Locales   | 143261466055 | FAIL   |
| Daily PR Fallback | 143655147454 | FAIL   |

All six core application build and testing jobs passed.

### 4.1 Extract Locales Failure

The workflow reported:

> GitHub Actions is not permitted to create or approve pull requests.

This is a repository automation permissions failure.

### 4.2 Daily PR Fallback Failure

The workflow reported:

> HTTP 401: Bad credentials

The workflow failed during a GitHub API request.

The exact reason why the configured credentials were rejected
was not established.

Neither auxiliary failure was an application compilation or
application-test failure. Both remain part of the CI audit.

No shared workflow files or repository credentials were modified
as part of this Tax documentation task.

### 4.3 Supporting Evidence

- [Build Code - 46823114617](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46823114617)
- [Demo Environment - 46823114286](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46823114286)
- [Extract Locales - 46823114237](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46823114237/job/143261466055)
- [Daily PR Fallback - 46935277820](https://github.com/Ghostfolio-Group-1/ghostfolio-software-engineering-project-g1/actions/runs/46935277820/job/143655147454)

## 5. Contribution Verification

### 5.1 Authored and Merged Pull Requests

| Iteration   | Merged PRs |
| ----------- | ---------: |
| Iteration 1 |         11 |
| Iteration 2 |         21 |
| Iteration 3 |         21 |
| Total       |         53 |

The December 1 pre-merge inventory contained 52 authored
merged PRs.

The December 2 inventory includes PR #382, increasing the
total to 53.

This snapshot excludes the documentation PR associated with
Issue #385, which has not yet merged.

### 5.2 Peer Reviews

The GitHub reviewer search returned 61 distinct pull requests.

Two self-authored pull requests, #98 and #104, were excluded.

The resulting inventory contains 59 distinct teammate PRs
reviewed.

This is a count of distinct reviewed pull requests, not a
count of review submissions or approvals.

### 5.3 Team Contribution Snapshot

The repository contained 88 direct main-targeted merged PRs
for the Iteration 3 audit window through December 2.

This count must be refreshed during final submission verification.

### 5.4 Audit Method

GitHub search criteria:

- `is:pr is:merged author:TharunSwaminathan`
- `is:pr reviewed-by:TharunSwaminathan`
- `is:pr is:merged base:main merged:2026-11-02..2026-12-02`

The November 29 authored and reviewed PR inventories are
retained as historical evidence.

## 6. Tax Implementation Reconciliation

| Feature                     | Verified implementation                  | Supporting PRs   |
| --------------------------- | ---------------------------------------- | ---------------- |
| FIFO acquisition lots       | Live API and React view                  | #195, #210       |
| Realized gains              | FIFO and Average Cost                    | #243             |
| Dividend withholding        | Live API and React view                  | #216, #229, #231 |
| Yearly summary              | Live API and React view                  | #245, #309       |
| TaxWorkspace                | Four integrated views                    | #252, #262       |
| Numeric and export testing  | Backend regression coverage              | #301, #331       |
| Live integration testing    | Tax API-to-React journey                 | #316             |
| Browser testing             | Tax user journey                         | #321             |
| Manual QA                   | Preliminary verification and limitations | #339             |
| Monetary formatting         | Implementation fix merged                | #349             |
| Report and demo preparation | Documentation merged                     | #367, #376, #382 |

Average Cost acquisition lots are not exposed through the
tax-lot endpoint.

Backend CSV and PDF generation services exist, but their
availability does not establish a working browser download
workflow.

## 7. Outstanding Issue Reconciliation

| Issue | Verified status | Assessment                                                      |
| ----- | --------------- | --------------------------------------------------------------- |
| #381  | Open            | Recording and delivery remain unverified                        |
| #337  | Open            | Remaining manual QA checks                                      |
| #155  | Open            | Engine-to-export trace integration incomplete                   |
| #190  | Open            | Browser CSV/PDF export workflow blocked                         |
| #242  | Open            | Realized gains implemented; relevance filter outstanding        |
| #244  | Open            | Yearly summary implemented; closure candidate                   |
| #247  | Open            | TaxWorkspace implemented; closure candidate                     |
| #189  | Open            | Gains and summary implemented; relevance filter outstanding     |
| #186  | Open            | Lots and withholding implemented; Average Cost lots unsupported |

Issues #244 and #247 have merged implementation and automated
testing evidence.

Their final closure should follow acceptance-criteria
reconciliation with the Scrum Master and relevant owners.

No issue is recorded as closed merely because some of its
implementation requirements have been completed.

## 8. Financial Evidence Preservation

The November 30 synthetic portfolio verification remains
unchanged.

| Metric                      |        FIFO | Average Cost |
| --------------------------- | ----------: | -----------: |
| Disposal proceeds (USD)     |        3460 |         3460 |
| Disposal cost basis (USD)   |        2530 |         2740 |
| Realized gains (USD)        |         930 |          720 |
| Gross dividend income (USD) |          70 |           70 |
| Total withholding           | Unavailable |  Unavailable |
| Total net dividends         | Unavailable |  Unavailable |

The portfolio contains 11 activities, five FIFO acquisition
lots, three disposals and three dividend records.

Unknown withholding correctly prevents a complete annual
withholding and net dividend total from being reported.

These values were verified on the older local application image.
They are not newly verified results from DEMO_SHA.

## 9. Historical Testing Evidence

Previously recorded targeted regression results:

- Tax backend: 271 passing tests.
- Tax React: 174 passing tests.
- Total targeted tests: 445 passing.

Historical Tax line coverage:

- Backend API: 92.38%.
- React frontend: 97.08%.

These counts and percentages retain their original November 25
regression and associated CI coverage baselines.

The current audit does not reattribute them to a different
commit or claim that the local tests were rerun.

## 10. Local Environment Verification

On December 2:

- Ghostfolio container: healthy.
- PostgreSQL container: healthy.
- Redis container: healthy.
- API health endpoint: HTTP 200 OK.
- Original PostgreSQL volume: present.
- Existing application image: 14ce62131c80.
- Application image creation date: November 18, 2026.

The team confirmed DEMO_SHA as `1eb8589`.

The local application image was not verified as a build of
that commit.

Final current-build manual verification, timed rehearsal,
recording, playback and delivery remain tracked under Issue #381.

## 11. Final Report Assembly

The merged Iteration 3 report skeleton references the Tax
report and demonstration script in Section 7.2.

The combined report remains owned by Raniya.

The Tax section is available in main for report assembly.
Completion of the assembled report was not independently
verified during this audit.

## 12. Final Verification Checklist

- [x] Main source baseline verified.
- [x] DEMO_SHA source equivalence verified.
- [x] Previous Tax documentation merge verified.
- [x] Authored PR statistics refreshed.
- [x] Peer-review inventory refreshed.
- [x] Six core CI job results verified.
- [x] Auxiliary CI failure causes investigated.
- [x] Historical financial evidence preserved.
- [x] Historical testing and coverage evidence preserved.
- [x] Outstanding Tax issues reconciled.
- [x] Tax report source reference confirmed.
- [ ] Issue #385 documentation PR approved and merged.

Separate outstanding activities:

- Current-build manual verification.
- Tax demonstration recording and delivery.
- Final Sprint Review story acceptance.
- December 4 final team-wide numerical audit.

## 13. Conclusion

The Tax report has been reconciled against the December 2
repository and CI evidence.

Implemented functionality, historical verification results and
outstanding limitations are documented separately.

The remaining demonstration requirements are tracked under
Issue #381 and are not considered completed by this audit.

Issue #385 may be closed after its documentation PR receives
independent approval and passes the required CI checks.
