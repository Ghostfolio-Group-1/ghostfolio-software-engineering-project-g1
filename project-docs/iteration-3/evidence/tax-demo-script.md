# Tax Metrics and Calculations - Five-Minute Demonstration

- **Presenter:** Tharun Swaminathan
- **Project:** Ghostfolio Extension - TA Breakers
- **Evidence snapshot:** November 29, 2026
- **Duration:** Five minutes

### 0:00-0:30 | Introduction

**Action:** Open the Tax workspace using the populated synthetic portfolio.

My contribution to this project was the Tax Metrics and Calculations module. Across the three iterations, I designed the financial data models, implemented the backend calculation engines, and developed the React interface using live API data.

The module provides four main views: Tax Lots, Realized Gains, Dividend Withholding and Yearly Summary.

### 0:30-1:15 | Tax Lots

**Action:** Open Tax Lots. Show acquisition records and change the lot-status filter.

The Tax Lots view tracks asset acquisition and consumption using FIFO accounting. Each lot records its acquisition date, original quantity, consumed quantity, remaining quantity and source transaction information.

The status filter allows users to display open lots or all returned lots, including closed lots when available.

Individual acquisition lots are currently supported only for FIFO. This avoids presenting unsupported Average Cost lot information.

### 1:15-2:00 | Realized Gains

**Action:** Open Realized Gains. Switch from FIFO to Average Cost.

The Realized Gains view calculates the profit or loss resulting from asset disposals.

FIFO consumes the earliest acquisition lots, while Average Cost determines the disposal cost basis using the accumulated average acquisition cost.

Switching methods retrieves the corresponding calculated results from the backend. These financial calculations use decimal-safe arithmetic rather than being recalculated in the frontend.

### 2:00-2:40 | Dividend Withholding

**Action:** Open Dividend Withholding and load year 2026.

This view presents gross dividends, withholding tax, net dividends, currencies and transaction information.

An important design decision was distinguishing unavailable financial information from actual zero values.

The synthetic portfolio contains dividends without recorded withholding amounts. Consequently, withholding and associated net amounts remain unavailable rather than being incorrectly displayed as zero.

### 2:40-3:30 | Yearly Tax Summary

**Action:** Open Yearly Summary, load 2026 and switch calculation methods.

The Yearly Summary consolidates realized gains, dividend income, withholding tax and related financial information for the selected year.

It also provides currency-specific breakdowns and diagnostic messages when information required for complete calculations is unavailable.

For example, missing historical exchange-rate information is identified rather than replaced with invented financial values.

### 3:30-4:15 | Architecture and Testing

**Action:** Display the architecture and testing evidence.

The Tax module follows a three-tier architecture, separating React presentation, NestJS business logic and data access.

Our November 25 targeted regression recorded 271 passing backend tests and 174 passing React tests.

The subsequent verified main-branch CI snapshot passed all six build and testing jobs, including integration and browser end-to-end testing.

Measured Tax line coverage was 92.38 percent for the backend and 97.08 percent for the React frontend.

### 4:15-5:00 | Contributions and Conclusion

**Action:** Display GitHub contribution evidence.

As of November 29, I authored 51 merged pull requests and reviewed 58 distinct pull requests authored by other contributors. I also served as the Iteration 2 Scrum Master.

All four primary Tax views use live backend APIs. Backend CSV and PDF generation services are implemented, although browser downloads, dedicated tax-relevance filtering and complete export trace integration remain outstanding.

Overall, my contribution focused on financial correctness, transaction traceability, maintainable architecture and evidence-based software testing.

Thank you.
