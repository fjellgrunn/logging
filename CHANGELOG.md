# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed
- Allow browser bundles to start without a Node environment while preserving statically inlined public settings and Node overrides.

## [4.4.73] - 2026-07-10

### Added

#### Circular Reference Protection
- Circular-safe serialization for log payloads
- Safe handling for circular objects in both `TEXT` and `STRUCTURED` formats
- Fallback behavior to prevent `TypeError: Converting circular structure to JSON` from crashing applications

#### API Key and Secret Masking
- API key masking for major providers:
  - **OpenAI**: `sk-*`, `sk-proj-*`
  - **Anthropic**: `sk-ant-*`
  - **AWS**: `AKIA*` (access keys)
  - **GitHub**: `ghp_*`, `gho_*`, `ghs_*`, `ghu_*`
  - **GitLab**: `glpat-*`
  - **Slack**: `xox*-*` (bot, app, user tokens)
  - **Google Cloud**: `AIza*`
- Generic secret pattern masking:
  - `api_key=`, `api-key=`, `apikey=`
  - `password=`
  - `secret=`
  - `token=`
  - `Bearer` tokens
- New `MaskingConfig` options:
  - `maskApiKeys` - Mask API keys (default: true)
  - `maskBearerTokens` - Mask Bearer tokens (default: true)
  - `maskPasswords` - Mask password patterns (default: true)
  - `maskGenericSecrets` - Mask generic secrets (default: true)
- Masking applies on the default write path when `masking.enabled` is true (still off by default)

#### Correlation ID Support
- `CorrelatedLogger` class for wrapping loggers with correlation ID prefixes
- `generateCorrelationId()` function for generating unique correlation IDs
- `createCorrelatedLogger()` factory function
- Optional `correlationId` field in `LogEntry` interface
- Optional `withCorrelationId()` and `getCorrelationId()` methods in `Logger` interface

#### Hierarchical Component Log Levels
- Recursive component-level overrides for package log configuration
- Resolution of effective log level by component path depth
- Component inheritance when specific sub-components are not configured

### Fixed
- Async logging is no longer hard-disabled outside tests

### Documentation
- Added `docs/CIRCULAR_REFERENCE_PROTECTION.md`
- Added `docs/ERROR_HANDLING.md`
- Added `docs/MASKING.md`
- Added docs/CORRELATION.md with correlation ID usage patterns
- Updated docs/HIERARCHICAL_LOG_LEVELS.md with validation notes
- Updated README.md with docs links for masking and circular-safety topics

