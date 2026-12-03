# Conclusion

Iteration 3 delivered the four features as usable screens, tested at every layer and checked by hand on a clean build. The main process lesson is about the freeze: sixteen pull requests merged between 6 PM on Nov 25 and Nov 30, most of them documentation and tests, and three that changed production code (#293, #294, #246) were merged as freeze exceptions without a recorded approval. Next time the freeze needs a named approver and a short written exception on the pull request before merge.

| Open item                                                | Issue      | Owner                 |
| -------------------------------------------------------- | ---------- | --------------------- |
| One definition of portfolio total (with or without cash) | #355       | Raniya, Arthur, Sesha |
| Client timeout when a backing service hangs              | #357       | Raniya                |
| Dashboard cards link to their feature pages              | #354       | Raniya                |
| Waterfall chart reachable from a page                    | #356       | Arthur                |
| Benchmark line on Overview; return comparison            | #160, #105 | Arthur                |
| Keyboard focus ring on chart toggles in Safari           | #338       | Arthur                |
