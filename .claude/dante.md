# Dante Workflows

## Development

### JS Style

- Use arrow functions.

### CSS Style

- Attach styles to classNames, not elements, attributes, etc. If an element needs to be styled but does not have a className, add it in the component.

### Validation Steps

- **Lint:** `npm run lint`
- **Test:** `npm test`
- **Live Test:** Run `BROWSER=none npm start` to serve the application locally at
  `http://localhost:3000/calculator`. Use the Playwright CLI to access the live application and
  verify that calculation works as expected. Store a screenshot in the repo's
  `.claude/dante-resources` folder (which is gitignored) for use in the Pull Request phase.

#### Using the Playwright CLI

The CLI is already installed and on the `PATH` as the `playwright-cli` binary. Invoke it directly.
Do not try to fetch it with `npx`, which will be refused as an untrusted package download.

```bash
playwright-cli open "http://localhost:3000/calculator"
# Click the buttons using the refs from the snapshot the previous command printed.
playwright-cli click e18
playwright-cli eval "document.querySelector('.component-display div').textContent"
playwright-cli screenshot --filename=.claude/dante-resources/<ticket>-live-test.png
playwright-cli close
```

Two notes on this sequence. Every command prints a fresh snapshot of the page whose element refs,
such as `e18`, change as the page re-renders, so read the refs from the most recent snapshot rather
than reusing refs from an earlier one. Also remember to run `close` at the end, because the browser
outlives the command that opened it and a leaked process will hold port 3000's client open.

## Pull Request

- Include the screenshot of the running application taken in the Development step.
