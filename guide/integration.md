# Connecting @fjell/logging

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## Where it fits

Record the operation and outcome at a shared boundary without spreading backend-specific logging code. Control redaction and retention at the sink. Do not log an Item body, physical address or error payload.

The [example](usage.md) makes one point observable. The application selects the operation and status. It keeps the body out of the record and explicitly enables masking for an email address in the message. Masking is opt-in. Filter fields before formatting and test each output sink. Pattern matching cannot classify every private value.

## Two connections to consider

| Neighbor | How the application uses it |
| --- | --- |
| [@fjell/http-api](https://getfjell.com/http-api.html?language=typescript) | Keep the method, duration and outcome when a roster request fails. Inspect each sink for header and body leakage. |
| [@fjell/lib](https://getfjell.com/lib.html?language=typescript) | Keep an operation ID across hooks and retries. Log a final failure once without serializing the failed Item. |

These are design choices. The actual direct Fjell relationships in the [release manifest](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/package.json) are listed below.

None.

## Try the boundary in your application

Exercise success and failure. Inspect the emitted fields for the operation and outcome alone.

Check an outcome and its side effects separately. Keep the authorization decision with the application. [Read the related chapters](https://getfjell.com/books.html#route-api) or [run the focused checks](playbooks.md).
