# @fjell/logging playbook

[@fjell/logging@5.0.1](https://www.npmjs.com/package/@fjell/logging/v/5.0.1) · [source v5.0.1](https://github.com/fjellgrunn/logging/tree/97110ba327ed47ae19e32289ef3b6859bc80b359) · [field guide](https://getfjell.com/logging.html?language=typescript)

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## 1. Decide before adding a dependency

Record the operation and outcome at a shared boundary without spreading backend-specific logging code. Use an existing structured logger when its output contract already meets the application’s needs.

Read the [decision record](https://getfjell.com/agents/logging.json) or run `node src/cli.mjs explain logging typescript` in [Navigator v0.2.0](https://github.com/fjellgrunn/navigator/tree/v0.2.0). The decision includes a proposed test. An adviser cannot certify the environment where your application will run.

## 2. Reproduce one behavior

Follow [the consumer run](usage.md). Match the package version, source SHA-256 and observation from `node scripts/run.mjs --json logging` with the [pinned recipe](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json). If the dependency tree differs, record it before changing any code.

Masking is opt-in. Filter fields before formatting and test each output sink. Pattern matching cannot classify every private value.

## 3. Check the source

Use Node.js 22.14+ or 24 in a fresh folder. The checked source revision is `97110ba327ed47ae19e32289ef3b6859bc80b359`.

~~~sh
git clone --depth 1 --branch v5.0.1 https://github.com/fjellgrunn/logging.git inspect-logging
cd inspect-logging
test "$(git rev-parse HEAD)" = "97110ba327ed47ae19e32289ef3b6859bc80b359" || exit 1
npm ci
node node_modules/vitest/vitest.mjs run tests/masking.test.ts tests/circular-safety.test.ts
~~~

This focused run passed **138 tests** on each of Node.js 22.24 and 24.24. The consumer above runs against npm. The tests here exercise a source checkout.

- [tests/masking.test.ts](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/tests/masking.test.ts)
- [tests/circular-safety.test.ts](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/tests/circular-safety.test.ts)

## 4. Extend the exercise

Capture the real sink using synthetic input at normal and diagnostic levels. Include a missing parent and a failed request. Assert that the event type survives while the submitted payload and private identifiers are absent.

This is a proposed application check. Record the setup, inputs, observations and any remaining differences. State whether the backing service was real, emulated or absent.
