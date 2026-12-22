import { getLogger } from "./logging.js";

export { getLogger };
export type { Logger, TimeLogger } from "./Logger.js";
export type { LoggingConfig, ComponentOverride } from "./config.js";
export { resolveLogLevel } from "./config.js";
export type { FloodControlConfig } from "./FloodControl.js";
export * as LogLevel from "./LogLevel.js";
export * as LogFormat from "./LogFormat.js";
export { safeFormat, safeInspect, stringifyJSON } from "./utils.js";

// Export masking utilities
export {
  maskString,
  maskObject,
  maskWithConfig,
  MaskingConfig,
  defaultMaskingConfig
} from "./utils/maskSensitive.js";
export {
  createMaskingMiddleware,
  maskLogEntry,
  maskLogEntries
} from "./middleware/maskMiddleware.js";
export type { LogEntry } from "./middleware/maskMiddleware.js";

// Export correlation ID utilities
export {
  CorrelatedLogger,
  generateCorrelationId,
  createCorrelatedLogger
} from "./correlation.js";

export default { getLogger };
