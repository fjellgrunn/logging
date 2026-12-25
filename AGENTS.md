# Working on @fjell/logging

[@fjell/logging@5.0.1](https://www.npmjs.com/package/@fjell/logging/v/5.0.1) · [source v5.0.1](https://github.com/fjellgrunn/logging/tree/97110ba327ed47ae19e32289ef3b6859bc80b359) · [field guide](https://getfjell.com/logging.html?language=typescript)

Record the operation and outcome at a shared boundary without spreading backend-specific logging code.

**When to skip it.** Use an existing structured logger when its output contract already meets the application’s needs.

## Before editing

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

1. Read the [local decision](guide/index.md) and [integration boundaries](guide/integration.md). Confirm the application's actual version and dependencies.
2. Start with the [consumer example](guide/usage.md). Which fields should reach the log? Compare the program's last line with the expected observation.
3. Reproduce against the [focused source tests](guide/playbooks.md) and report the exact revision and Node version. Exercise any new behavior in the application as well as in the library.

Control redaction and retention at the sink. Do not log an Item body, physical address or error payload.

Keep the [logging basics](guide/llm-logging-basics.md), [request tracing](guide/llm-request-tracing.md) and [masking notes](guide/llm-safety-and-masking.md) in scope when changing sinks.

## Evidence for the change

Exercise success and failure. Inspect the emitted fields for the operation and outcome alone.

Include the failing assertion, the smallest change, the passing check and what remains unverified. Keep synthetic fixtures separate from customer data. If you only read the [machine-readable decision](https://getfjell.com/agents/logging.json), label the result as a proposal.
