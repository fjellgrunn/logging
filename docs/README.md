# @fjell/logging · Integration

Provides structured loggers, shared context and masking for TypeScript services. Choose the fields needed for diagnosis before sending an event to the configured output.

[npm 5.0.2](https://www.npmjs.com/package/@fjell/logging/v/5.0.2) · [Release source](https://github.com/fjellgrunn/logging/tree/cd16a3a715e77ad4a09362e5986ad17904e88079) · [Manifest](https://github.com/fjellgrunn/logging/blob/cd16a3a715e77ad4a09362e5986ad17904e88079/package.json)

[Run the example](https://github.com/fjellgrunn/logging/blob/working/.github/README.md) · [Source](logging.mjs)

## Log operations and mask fields

Record the operation and outcome. In TypeScript a correlation ID can link related events. Limit the fields sent to each sink and apply masking before serialization. The native event types use a smaller vocabulary.

| API | Use |
| --- | --- |
| `getLogger` | Create a logger for the named component. |
| `createCorrelatedLogger` | Associate entries from one request using a correlation identifier. |
| `maskLogEntry` | Mask sensitive fields in a structured entry before sending it to a sink. |

Masking complements an allowlist. Do not send access tokens, complete request bodies or database records to a log sink.

## Direct dependencies

The [release manifest](https://github.com/fjellgrunn/logging/blob/cd16a3a715e77ad4a09362e5986ad17904e88079/package.json) has no direct Fjell runtime dependencies.

## Verify the release

1. Use an empty directory and the [example program](https://github.com/fjellgrunn/logging/blob/working/docs/logging.mjs). Check the output against the expected output.
2. Inspect the dependency tree with `npm ls @fjell/logging` and confirm `5.0.2`. Match the installed version to the [release source](https://github.com/fjellgrunn/logging/tree/cd16a3a715e77ad4a09362e5986ad17904e88079) before comparing behavior.
3. Log a successful read and a failed read with synthetic input. Inspect the serialized results. Check that record bodies, identifiers and nested error details stay out of the emitted fields.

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

## Related APIs

- [Key equality and store behavior](https://getfjell.com/core.html?language=typescript)
- [Validate a change before writing](https://getfjell.com/lib.html?language=typescript)
- [Request and response handling](https://getfjell.com/http-api.html?language=typescript)

[API reference](https://getfjell.com/logging.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-logging) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-logging) · [Tests](https://getfjell.com/logging.html?language=typescript#reference-check)

<details>
<summary>Earlier API examples and project notes</summary>

## Additional Documentation

- [Correlation IDs](./CORRELATION.md)
- [Hierarchical Log Levels](./HIERARCHICAL_LOG_LEVELS.md)
- [Circular Reference Protection](./CIRCULAR_REFERENCE_PROTECTION.md)
- [Sensitive Data Masking](./MASKING.md)
- [Error Handling and Resilience](./ERROR_HANDLING.md)

## How do I install it?

`yarn add @fjell/logging`

Then create an environment variable called `LOGGING_CONFIG` and configure it as follows:

````
LOGGING_CONFIG=`
{
    "logLevel": "DEFAULT",
    "logFormat": "TEXT",
    "overrides": {
        "@myproject/core": { "logLevel": "INFO" },
        "@myproject/lib": { "logLevel": "DEBUG" },
        "@myproject/express-router": { "logLevel": "DEFAULT" },
    }
}
````

In your code, you can use it like this, note that I'm assuming you have a project called `@myproject/core`.   Create a logger.js file in the root of your project, and are the following code:

````
import Logging from "@fjell/logging";

const LibLogger = Logging.getLogger("@myproject/core");

export default LibLogger;
````

Then in another file, import the LibLogger and get an instance of a logger from it:

````
import LibLogger from "./logger.js";

const logger = LibLogger.get("my-component");

logger.info("Hello, world!");
````

This would generate a log message that prints out `[INFO] - [@myproject/core] [my-component] Hello, world!`.

Note that you can pass as many components as you want to the `get` method.  The components are just used to create a category for the log message.  It's a way to group related logs together.  For example:

````
const logger = LibLogger.get("my-component", "my-sub-component");

logger.info("Hello, world!");
````

This would generate a log message that prints out `[INFO] - [@myproject/core] [my-component] [my-sub-component] Hello, world!`.

## What methods are available on `logger`?

* emergency (highest priority)
* alert
* critical
* error
* warning
* notice
* info
* debug
* DEFAULT (lowest priority)

Every instance of logger also has two methods that return new instance of logger:

* time(message: string, ...data: any[]) => TimeLogger
* get(...components: string[]) => Logger

The `TimeLogger` has two methods, and is used to time the execution of a block of code.

* end() => void
* log(...data: any[]) => void

## What were the overrides in that `LOGGING_CONFIG` environment variable?

The overrides are used to set the log level for a specific project or component.  For example, if you have a project called `@myproject/core` and you want to set the log level to `INFO`, you can do the following:

````
LOGGING_CONFIG=`
{
    "logLevel": "DEFAULT",
    "logFormat": "TEXT",
    "overrides": {
        "@myproject/core": { "logLevel": "INFO" },
        "@myproject/lib": { "logLevel": "DEBUG" },
        "@myproject/express-router": { "logLevel": "DEFAULT" },
    }
}
````

## Wait, what if I don't use yarn?  How do I install it then?

You have a lot of question, don't you? We think the answer is `npm install @fjell/logging`, but we're not sure because we (the project) use yarn.

Please, calm down about that last sentence.  You don't need to write a complainy post about it.Don't read that last statement as some sort of endorsement of yarn or a recommendation, it's just a fact about this project.  If you want to add more helpful information for people using npm, go ahead and submit a pull request.

## Where do I create that environment variable?

We can't answer that for you, but it also is the kind of question that would be asked by someone who might not be ready to use this library.  If you're ready to use it, you'll know where to put the environment variable.   Some examples, if you are running a node application, you might put it in a `.env` file and use the dotenv library.  If you are running an application something like Google Cloud Run, you'll configure this as an environment variable.   If you don't know what these mean, go look it up.

## What are the valid values for `logLevel`?

Set the log level to one of the following values sorted from highest priority to lowest priority.   when you define the `logLevel` in the `LOGGING_CONFIG` environment variable, you are defining the lowest priority of messages to include in the generated logs.

* EMERGENCY (highest priority)
* ALERT
* CRITICAL
* ERROR
* WARNING
* NOTICE
* INFO
* DEBUG
* DEFAULT (lowest priority)

Note that these log levels are going to correlate to the log levels currently available on Google Cloud Observability.  Again, don't that this as a recommendation to use Google Cloud, the use of this list was a pragmatic choice to ensure that this library had enoguh levels to match GCP.

### Are log levels configurable?

Not at the moment, but you are welcome to fork this repository and make a pull a request if that's something you need.

## What are the valid values for `logFormat`?

Set the log format to one of the following values.

* TEXT
* STRUCTURED

`TEXT` is the default log format and it's a simple text format.

`STRUCTURED` is a structured format that's designed to be consumed by Google Cloud Observability.

### Are log formats configurable?

No, but, again, you are welcome to fork this repository and make a pull a request if that's something you need.

## How does it compare to other logging libraries?

Not sure, why don't you go and use another logging library? The authors of this library don't really care to compete or compare what they are doing with another logging library. If you are trying to capture logs, maybe this library is for you. That's a decision you need to make.

This answer isn't trying to be 'flippant' or 'sarcastic'. It's just that the project isn't here to compete.  In fact, other logging libraries are probably much more capable. Go use them.

## How do I participate in this project?

You can participate in this project by forking the repository and making a pull request.  You can also participate by reporting issues or suggesting features.  If you have a question, go ahead and ask it on the issue tracker.  The project that published this isn't particularly active, but we'll try to respond to issues and pull requests.

</details>
