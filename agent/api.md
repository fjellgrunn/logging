# Source map · @fjell/logging 5.0.2

Resolve `@fjell/logging` in the consuming workspace. Check the exact export map, declarations and ESM entry point before generating an import.

## Start here

- [`maskLogEntry`](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/src/middleware/maskMiddleware.ts#L28) · declaration
- [`defaultMaskingConfig`](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/src/utils/maskSensitive.ts#L205) · declaration

Start with an allowlist of operation fields. Apply masking to the structured entry before dispatch. Inspect the serialized sink too, since free text may contain data the field rules cannot identify.

Use these anchors to inspect the declarations and the relevant examples in a single revision. A file path is a reference for reading source. It does not grant a supported deep import. Confirm argument and return types before editing the caller.

## Read a check before implementing

- [`Masking Utilities`](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/tests/masking.test.ts#L16)
- [`maskString`](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/tests/masking.test.ts#L17)
- [`should mask private key blocks`](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/tests/masking.test.ts#L18)
- [`should mask RSA private key blocks`](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/tests/masking.test.ts#L27)
- [`should mask EC private key blocks`](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/tests/masking.test.ts#L35)
- [`should mask DSA private key blocks`](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/tests/masking.test.ts#L43)

The [reference file](https://github.com/fjellgrunn/logging/blob/97110ba327ed47ae19e32289ef3b6859bc80b359/tests/masking.test.ts) comes from `97110ba327ed47ae19e32289ef3b6859bc80b359`. Its SHA-256 is `637812487521d92fd6f49174a7b90140ce525a71067dfcc599603466df5efec1`. Compare the complete file at that commit with the recorded bytes if there is a version discrepancy.

## Catch the wrong result

Search the serialized events for the synthetic value, nested exception text and a raw key. All three must be absent, including on the failure path.

[Run the source checks](verify.md) · [Plan an integration](use.md)
