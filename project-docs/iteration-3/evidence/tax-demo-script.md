# Tax Metrics and Calculations - Five-Minute Demonstration

- **Presenter:** Tharun Swaminathan
- **Project:** Ghostfolio Extension - TA Breakers
- **Script revised:** December 1, 2026
- **Synthetic data verification:** November 30, 2026
- **Target duration:** Five minutes
- **Recording status:** Pending

### 0:00-0:30 | Introduction

**Action:** Open the Tax workspace using the populated synthetic portfolio.

My contribution to this project was the Tax Metrics and Calculations module. Across three iterations, I designed the financial data models, implemented the backend calculation engines and developed the React interface using live API data.

The module provides four main views: Tax Lots, Realized Gains, Dividend Withholding and Yearly Summary.

### 0:30-1:15 | Tax Lots

**Action:** Open Tax Lots and switch between Open lots and All lots.

The Tax Lots view tracks asset acquisitions and consumption using FIFO accounting.

Our synthetic portfolio contains five acquisition lots. Four have remaining quantities, while one has been fully consumed.

The closed lot originally contained ten units, all of which were consumed.

The status filter allows users to exclude closed lots or display all returned lots.

Individual acquisition lots are currently supported only for FIFO, avoiding unsupported Average Cost lot information.

### 1:15-2:00 | Realized Gains

**Action:** Open Realized Gains and switch from FIFO to Average Cost.

This view calculates profit or loss resulting from asset disposals.

Our three synthetic disposals produce total realized gains of 930 dollars under FIFO and 720 dollars under Average Cost.

FIFO consumes the earliest acquisition lots, while Average Cost calculates disposal cost basis using accumulated average acquisition costs.

The difference of 210 dollars demonstrates how the selected accounting method affects realized gains.

The frontend retrieves authoritative results from the backend, which uses decimal-safe financial arithmetic.

### 2:00-2:40 | Dividend Withholding

**Action:** Open Dividend Withholding and load year 2026.

This view presents gross dividends, withholding tax, net dividends and transaction information.

Our first dividend has a gross amount of 20 dollars, withholding of 3 dollars and a net amount of 17 dollars.

The second dividend has explicitly recorded zero withholding.

The third dividend has unknown withholding, so its withholding and net amounts remain unavailable.

This distinction prevents missing information from being incorrectly represented as zero.

### 2:40-3:30 | Yearly Tax Summary

**Action:** Open Yearly Summary, load 2026 and switch calculation methods.

The yearly summary consolidates realized gains, dividend income and related financial information.

Both accounting methods report gross disposal proceeds of 3,460 dollars and gross dividend income of 70 dollars.

FIFO reports a cost basis of 2,530 dollars and realized gains of 930 dollars.

Average Cost reports a cost basis of 2,740 dollars and realized gains of 720 dollars.

Because one dividend has unknown withholding, the complete annual withholding and net dividend totals are unavailable. The summary explicitly reports this limitation.

### 3:30-4:15 | Architecture and Testing

**Action:** Display the architecture and testing evidence.

The Tax module follows a three-tier architecture separating React presentation, NestJS business logic and data access.

Our November 25 targeted regression recorded 271 passing backend tests and 174 passing React tests.

The historical Tax coverage snapshot measured 92.38 percent backend line coverage and 97.08 percent React line coverage.

The December 1 main-branch verification also confirmed successful Build Code and Demo Environment workflows, including automated integration and browser testing.

### 4:15-5:00 | Contributions and Conclusion

**Action:** Display GitHub contribution evidence.

By November 30, I had authored 52 merged pull requests across the three iterations. I also served as the Iteration 2 Scrum Master and contributed to peer reviews across the project.

All four primary Tax views use live backend APIs.

Backend CSV and PDF generation services are implemented, although browser downloads, dedicated tax-relevance filtering and complete export trace integration remain outstanding.

My contribution focused on financial correctness, transaction traceability, maintainable architecture and evidence-based software testing.

Thank you.
