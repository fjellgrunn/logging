# Verify @fjell/logging 5.0.2

## Reproduce from source

[Baseline 5.0.1 at 97110ba327ed](https://github.com/fjellgrunn/logging/tree/97110ba327ed47ae19e32289ef3b6859bc80b359) · [Evidence file](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/tests/masking.test.ts)

Run source checks only from a clean, trusted checkout. An installed package may omit the test suite. The linked baseline predates this documentation package. Repeat the check on the installed version before claiming it passed there. Read the test file, fixtures, hooks and service requirements before running any commands. Installation may download dependencies and execute project build steps.

Use Node.js 24 and the source lockfile. Run npm test separately for broader coverage. Some full test scripts also run formatting or generate output.

```sh
npm ci
npx --no-install vitest run tests/masking.test.ts
```

## Test the consumer separately

The following is a proposed application exercise. The linked source check covers one part of the problem. It cannot certify the consuming application.

1. Capture the final sink in a test. Emit one successful lookup and one rejected write. Use a conspicuous synthetic value in the request body.
2. **Observe success.** The sink distinguishes the two operations and their results using a small, stable vocabulary.
3. **Break one assumption.** Search the serialized events for the synthetic value, nested exception text and a raw key. All three must be absent, including on the failure path.
4. **Check the boundary.** Treat logging transport, sampling, retention and access policy as host decisions. Scrubbing only the happy path is insufficient.

Start with an assertion that fails for the intended reason. A missing tool, permission failure or skipped case cannot serve as that failure. Restore the correct implementation, repeat both checks and keep the failing fixture in the suite.

## Handoff

Return the permitted field names and the assertions over captured bytes, with no production logs.

Record the revision, runtime, command, exit status and skipped services. Separate the observed baseline, the observed application result and what remains unverified. Stop when the version or surface differs from the one reviewed. Request an updated source reference before proceeding.

[Integration](use.md) · [Machine contract](../FJELL_AGENT.json)
