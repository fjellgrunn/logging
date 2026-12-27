import { maskLogEntry, defaultMaskingConfig } from "@fjell/logging";

const entry = {
  level: "info",
  timestamp: "2026-01-01T00:00:00Z",
  message: "Lookup for user@example.org",
  data: { operation: "read", status: 404 }
};
const result = maskLogEntry(entry, { ...defaultMaskingConfig, enabled: true });
console.log(result.message, result.data.status);
