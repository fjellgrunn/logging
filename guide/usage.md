# Which fields should reach the log?

[@fjell/logging@5.0.1](https://www.npmjs.com/package/@fjell/logging/v/5.0.1) · [source v5.0.1](https://github.com/fjellgrunn/logging/tree/97110ba327ed47ae19e32289ef3b6859bc80b359) · [field guide](https://getfjell.com/logging.html?language=typescript)

The application selects the operation and status. It keeps the body out of the record and explicitly enables masking for an email address in the message.

## Run with a checked lockfile

Use Node.js 22.14+ or 24. In a fresh parent directory run the following. The lab's checkout contains all sixteen exercises. The standalone variant below installs just this example’s inputs.

~~~sh
git clone --depth 1 --branch v0.1.0 https://github.com/fjellgrunn/example-node.git fjell-node-lab
cd fjell-node-lab
node scripts/run.mjs --describe logging
npm ci
npm test
node scripts/run.mjs --json logging
~~~

Look for this observation in the JSON result.

> Only the operation and result remain in the structured data.

Masking is opt-in. Filter fields before formatting and test each output sink. Pattern matching cannot classify every private value.

## Run only this program

Start in a new empty directory outside the lab. Save the following as `package.json`. Keep the resulting lockfile for a repeatable run. It pins transitive versions that can change on a new resolution.

~~~json
{
  "name": "club-logging",
  "private": true,
  "type": "module",
  "version": "0.0.0",
  "dependencies": {
    "@fjell/logging": "5.0.1"
  },
  "devDependencies": {
    "typescript": "5.9.3",
    "@types/node": "22.20.8"
  }
}
~~~

Save [logging.mts](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/logging.mts) alongside the manifest. This listing matches its source at `a67a9797ed28`.

~~~ts
import assert from "node:assert/strict";
import { maskLogEntry, defaultMaskingConfig } from "@fjell/logging";

const incoming = {
  operation: "read",
  status: 404,
  body: "private fixture",
  contact: "mira@example.org",
};
// Choose the fields first. The masker is an extra check on the allowed message.
const safe = maskLogEntry(
  {
    level: "info",
    timestamp: "2026-04-19T15:00:00Z",
    message: "Roster request from " + incoming.contact,
    data: { operation: incoming.operation, status: incoming.status },
  },
  { ...defaultMaskingConfig, enabled: true },
);
assert.equal(safe.message, "Roster request from ****");
assert.doesNotMatch(JSON.stringify(safe), /mira@example\.org|private fixture/);
assert.deepEqual(safe.data, { operation: "read", status: 404 });
assert.equal(incoming.contact, "mira@example.org");
console.log("Only the operation and result remain in the structured data.");
~~~

The two compiler invocations check Bundler resolution and produce a NodeNext build. Check the audit output, including any advisories below the failure threshold.

~~~sh
npm install --package-lock-only
npm ci
npm ls --all
npm audit --audit-level=high
node node_modules/typescript/bin/tsc logging.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --noEmit --module ESNext --moduleResolution Bundler
node node_modules/typescript/bin/tsc logging.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --module NodeNext
node build/logging.mjs
~~~

Both variants used synthetic data. The stand-alone program prints the observation above. [Try a related failure case](playbooks.md) or [review the integration](integration.md).
