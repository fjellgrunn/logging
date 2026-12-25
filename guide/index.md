# @fjell/logging in a team roster

[@fjell/logging@5.0.1](https://www.npmjs.com/package/@fjell/logging/v/5.0.1) · [source v5.0.1](https://github.com/fjellgrunn/logging/tree/97110ba327ed47ae19e32289ef3b6859bc80b359) · [field guide](https://getfjell.com/logging.html?language=typescript)

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## Which fields should reach the log?

The application selects the operation and status. It keeps the body out of the record and explicitly enables masking for an email address in the message.

| Decision | Criterion |
| --- | --- |
| Choose this library | Record the operation and outcome at a shared boundary without spreading backend-specific logging code. |
| Keep it simpler | Use an existing structured logger when its output contract already meets the application’s needs. |
| Responsibility of the caller | Control redaction and retention at the sink. Do not log an Item body, physical address or error payload. |

## Choose a starting point

- [Run one program](usage.md) from a clean consumer. Expected result — Only the operation and result remain in the structured data.
- [Trace the interfaces](integration.md) to see what belongs in the surrounding application.
- [Check the source and plan a failure case](playbooks.md) against the verified release.
- [Read the field books](https://getfjell.com/books.html#route-api) · Which fields and identifiers should cross a public interface?

[Decision data](https://getfjell.com/agents/logging.json) · [All sixteen exercises](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json)
