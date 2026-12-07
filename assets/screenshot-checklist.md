# Screenshot index

The completed report is [devtools-report.pdf](devtools-report.pdf). Original captures are saved in `screenshots/`; some PDF figures show a closer view of the relevant area.

| PDF page | Requirement | Screenshot |
| --- | --- | --- |
| 1 | Info/log, warning, error, table, group, and styled output | [Console messages](screenshots/console-messages.png) |
| 2 | 404, uncaught TypeError, and performance violation | [Browser diagnostics](screenshots/browser-diagnostics.png) |
| 3 | Filter by log level | [Info](screenshots/filter-info.png), [Warnings](screenshots/filter-warnings.png), [Errors](screenshots/filter-errors.png) |
| 4 | Filter by text and regular expression | [Text](screenshots/filter-text.png), [Regular expression](screenshots/filter-regex.png) |
| 5 | Filter by message source | [Source filter](screenshots/filter-source.png) |
| 6 | Filter by user messages | [User messages](screenshots/filter-user-messages.png) |
| 7 | Reproduce the bug | [Incorrect result and source](screenshots/bug-reproduced.png) |
| 8 | Sources line breakpoint and Scope inspection | [Breakpoint and Scope](screenshots/breakpoint-scope.png) |
| 9 | Watch and Console evaluation while paused | [Paused Console](screenshots/paused-console.png), [Watch detail](screenshots/watch-expression.png) |
| 10 | Apply the code correction | [Corrected source](screenshots/corrected-source.png) |
| 11 | Verify the corrected behavior | [15 lb result](screenshots/fixed-result.png) |

The fix is saved in `weight-demo.js` and used by `index.html`. The intentional bug remains in `weight-bug.js` and `bug.html` for comparison. The Console expression history visible in some filtering captures is separate from the project's logged messages.
