# Using @fjell/logging 5.0.2 with an agent

A useful operational record describes what happened at a boundary without carrying the Item itself.

**Read first.** Open [FJELL_AGENT.json](FJELL_AGENT.json) beside this file. Check `distribution` against the application before selecting `maskLogEntry`, `defaultMaskingConfig`. Check the installed version and integrity in the application's lockfile. A repository branch can predate the installed package.

Start with an allowlist of operation fields. Apply masking to the structured entry before dispatch. Inspect the serialized sink too, since free text may contain data the field rules cannot identify.

**Skip it when appropriate.** An existing application logger with an enforced field allowlist and adequate tests may already satisfy the requirement.

**First test.** Search the serialized events for the synthetic value, nested exception text and a raw key. All three must be absent, including on the failure path.

Choose the [API references](agent/api.md), [integration guide](agent/use.md), [verification steps](agent/verify.md) or [task instructions](agent/SKILL.md). Use the source instructions only in a matching checkout. This guidance grants no access or permission to change a service.

---

## Working in the source repository

The following project notes apply to the source checkout. Some commands and links refer to tests or tools omitted from installed packages. Check the cited revision before comparing results.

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
