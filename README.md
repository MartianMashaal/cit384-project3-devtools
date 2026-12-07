# CIT 384 - Project 3: Chrome DevTools

Mashaal Jan

This is a separate copy of [Project 2](https://github.com/MartianMashaal/cit384-project2). The original repository was not changed.

- [Live project (fixed version)](https://martianmashaal.github.io/cit384-project3-devtools/)
- [Intentional bug version](https://martianmashaal.github.io/cit384-project3-devtools/bug.html)
- [PDF documentation](assets/devtools-report.pdf)
- [Screenshot index](assets/screenshot-checklist.md)

## Practice controls

The original GigaPet buttons still work. The added section has buttons for the console methods, a missing-file request, a TypeError, and a deliberately slow click handler. These errors run only when their buttons are clicked. Enable Verbose in Chrome's Console to see the performance violation.

The weight calculator demonstrates an input conversion bug: `12 + "3"` produces `"123"`. The fixed version uses `Number(amount)` and produces `15`. `bug.html` preserves the incorrect version for the breakpoint exercise.

## Debugging example

Open `bug.html` and add 3 to the starting weight of 12 to reproduce the wrong result. In Sources, set a breakpoint on line 6 of `weight-bug.js`, reset the weight, and click Add weight again. Scope shows `amount` as `"3"` and `newWeight` as `"123"`. The Watch expression `typeof amount` returns `"string"`, while `currentWeight + Number(amount)` evaluates to `15` in the paused Console.

The correction is saved in `weight-demo.js`. Open the fixed page and add 3 to verify `12 + 3 = 15 lb`. The PDF includes labeled screenshots of the logging methods, browser diagnostics, filters, breakpoint, variable inspection, and corrected result.

## Files

- `index.html`: GigaPet and the fixed weight calculator
- `bug.html`: the same page with the intentional calculation bug
- `script.js`: original Project 2 game code
- `devtools.js`: console messages and intentional browser errors
- `weight-bug.js`: original faulty calculation
- `weight-demo.js`: corrected calculation
- `style.css`, `images/`, and `vendor/`: styling and original game assets
- `assets/`: documentation and screenshots

Use the live site or VS Code Live Server. The 404 example needs an HTTP server, so opening the HTML as a local file is not sufficient.

## References

- [Chrome: Log messages in the Console](https://developer.chrome.com/docs/devtools/console/log/)
- [Chrome: Debug JavaScript](https://developer.chrome.com/docs/devtools/javascript/)
- [Original Project 2 snapshot](https://github.com/MartianMashaal/cit384-project2/tree/ee34047552194ae9125503dfc06407043a8fa0ab)

The local jQuery copy and its license are preserved in `vendor/`.
