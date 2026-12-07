# DevTools screenshot checklist

The code is ready to demonstrate. The required Chrome DevTools screenshots still need to be captured and added to the PDF. The webpage screenshots alone do not complete the assignment.

Open the live project in desktop Chrome. Open DevTools with Ctrl+Shift+J on Windows or Command+Option+J on macOS. Keep the Console open while using the practice buttons.

Captured: [all six console logging examples](screenshots/console-messages.png). This screenshot is saved for the final PDF; the remaining captures are listed below.

Captured: [browser diagnostics](screenshots/browser-diagnostics.png), showing the actual 404 response, uncaught TypeError, and 1000 ms click-handler violation.

Captured: log-level filters for [Info](screenshots/filter-info.png), [Warnings](screenshots/filter-warnings.png), and [Errors](screenshots/filter-errors.png). Each screenshot shows the active level and its filtered output.

Captured: [text filtering](screenshots/filter-text.png) with PET WARNING and [regular-expression filtering](screenshots/filter-regex.png) with /PET (INFO|WARNING)/. The visible ReferenceError is from an unrelated expression entered at the Console prompt, not the project script.

Captured: [message-source filtering](screenshots/filter-source.png) with url:devtools.js and [User messages](screenshots/filter-user-messages.png) selected in the Console sidebar. All required Console evidence is now collected; the Sources workflow captures remain.

## Console captures

1. **Logging methods:** Click **Log messages**. Capture the info, warning, error, table, expanded group, and green styled message. More than one image is fine if they do not fit.
2. **Browser diagnostics:** Enable **Verbose**, then click **Cause 404**, **Cause TypeError**, and **Slow handler (1 second)**. Capture the actual 404, uncaught TypeError, and performance violation. The violation duration depends on the machine. Do not substitute a manually printed warning.
3. **Info only:** Use the log-level menu to leave only Info checked.
4. **Warnings only:** Leave only Warnings checked.
5. **Errors only:** Leave only Errors checked.
6. **Text:** Restore all levels and enter `PET WARNING` in Filter.
7. **Regular expression:** Replace the filter with `/PET (INFO|WARNING)/`.
8. **Message source:** Enter `url:devtools.js` in the Filter box to isolate messages from that script.
9. **User messages:** Select the sidebar's **User messages** category. The browser-generated diagnostics should be excluded.

Captured: [line-of-code breakpoint and Scope](screenshots/breakpoint-scope.png). Execution is paused at line 6 of weight-bug.js with currentWeight = 12, amount = "3", and newWeight = "123". Watch expressions, the paused Console evaluation, and applying the fix still need evidence.

Captured: [Watch inspection while paused](screenshots/watch-expression.png), showing typeof amount = "string" alongside Scope values at the breakpoint. The paused Console evaluation and applying the fix remain.

Captured: [Console evaluation while paused](screenshots/paused-console.png). currentWeight + Number(amount) evaluates to 15, with Watch and Scope visible. Applying the correction and verifying the resulting page still need evidence.

## Debugging captures

10. **Reproduce:** Open `bug.html`, refresh, and click **Add weight** with the input set to 3. The wrong result is `12 + 3 = 123 lb`.
11. **Pause and inspect:** In Sources, open `weight-bug.js` and set a breakpoint on line 6 (`pet_info.weight = newWeight;`). Refresh and click **Add weight** again. Capture the highlighted breakpoint and Scope values. Add Watch expressions `amount`, `typeof amount`, `newWeight`, and `typeof newWeight`. Open the Console drawer and evaluate `currentWeight + Number(amount)`; it should give `15`. Use additional images if needed to keep each pane readable.
12. **Apply and verify the fix:** Resume execution. In the Sources editor change line 5 to `var newWeight = currentWeight + Number(amount);`, save, and disable the breakpoint. Without refreshing, click **Reset weight**, then **Add weight**. Capture the edited source and the corrected `12 + 3 = 15 lb` result. Reset weight again and check `0.5`; it should give `12.5`. The committed `index.html` uses the same fix in `weight-demo.js`. Refreshing `bug.html` restores its intentional bug unless you have configured local overrides.

Save the captures under `assets/screenshots/`, insert them into the PDF with the labels above, and remove the draft status only after every required item is shown.
