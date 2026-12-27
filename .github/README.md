# @fjell/logging

Provides structured loggers, shared context and masking for TypeScript services. Choose the fields needed for diagnosis before sending an event to the configured output.

[npm 5.0.2](https://www.npmjs.com/package/@fjell/logging/v/5.0.2) · [Release source](https://github.com/fjellgrunn/logging/tree/cd16a3a715e77ad4a09362e5986ad17904e88079) · [Manifest](https://github.com/fjellgrunn/logging/blob/cd16a3a715e77ad4a09362e5986ad17904e88079/package.json)

## Record the operation without storing its payload

Select the safe fields before logging. The masker removes the sample address from the message. Apply your own policy to nested objects, identifiers and error text.

Save [logging.mjs](https://github.com/fjellgrunn/logging/blob/working/docs/logging.mjs) in an empty directory. Run the following with Node.js 22.14+ or 24 and npm.

```sh
npm install --save-exact @fjell/logging@5.0.2
node logging.mjs
```

```js
import { maskLogEntry, defaultMaskingConfig } from "@fjell/logging";

const entry = {
  level: "info",
  timestamp: "2026-01-01T00:00:00Z",
  message: "Lookup for user@example.org",
  data: { operation: "read", status: 404 }
};
const result = maskLogEntry(entry, { ...defaultMaskingConfig, enabled: true });
console.log(result.message, result.data.status);
```

Expected output

```text
Lookup for **** 404
```

## Log operations and mask fields

Record the operation and outcome. In TypeScript a correlation ID can link related events. Limit the fields sent to each sink and apply masking before serialization. The native event types use a smaller vocabulary.

| API | Use |
| --- | --- |
| `getLogger` | Create a logger for the named component. |
| `createCorrelatedLogger` | Associate entries from one request using a correlation identifier. |
| `maskLogEntry` | Mask sensitive fields in a structured entry before sending it to a sink. |

Masking complements an allowlist. Do not send access tokens, complete request bodies or database records to a log sink.

## Application checks

Log a successful read and a failed read with synthetic input. Inspect the serialized results. Check that record bodies, identifiers and nested error details stay out of the emitted fields.

## Documentation

[API reference](https://getfjell.com/logging.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-logging) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-logging) · [Tests](https://getfjell.com/logging.html?language=typescript#reference-check)

[Integration and tests](https://github.com/fjellgrunn/logging/blob/working/docs/README.md) · [More examples](https://getfjell.com/example-node.html#sample-logging) · [Agent guide](https://getfjell.com/agents.html#guide-logging)
