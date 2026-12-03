# Executive summary

Iteration 3 turned the Iteration 2 backend into a working product inside Ghostfolio. Each feature now has a React screen mounted in the Angular client, on shared components and one data layer: Portfolio Risk (Sesha), Tax lots and realized gains (Tharun), interactive performance Charts with drawdown (Arthur), and a Unified Dashboard that combines all three in one request and keeps working when one of them fails (Raniya).

Every change went through an issue, a branch, a pull request, a teammate's review and required CI checks: lint and format, unit, component, integration against a live API, and end-to-end browser tests on a clean, seeded demo stack. A 42-test manual QA pass on Nov 23–24 found 10 failures; at the Nov 25 freeze each one was fixed or had an owner, and the Dec 1 re-checks on the demo build confirmed the layout, drawdown and dark-mode fixes. Late merges after the freeze, including three production-code exceptions, are listed in section 3.

Still open for the next iteration: one definition of portfolio total across features (#355), request timeouts when a backing service hangs (#357), dashboard card links (#354), the waterfall chart (#356), the benchmark line on the Overview chart and return comparison (#160, #105), and the Safari keyboard focus ring (#338).
