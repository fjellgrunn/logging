import { buildSync } from 'esbuild';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import type { LoggingConfig } from '../src/config.js';

function browserConfig(globals: object, define: Record<string, string> = {}): LoggingConfig {
  const { outputFiles } = buildSync({
    entryPoints: ['src/config.ts'], platform: 'browser', format: 'iife',
    bundle: true, write: false, globalName: 'configModule', define
  });
  return runInNewContext(`${outputFiles[0].text}\nconfigModule.configureLogging()`, globals);
}

describe('configuration in browser bundles', () => {
  it.each([{}, { process: {} }])('uses safe defaults without a Node environment (%#)', globals => {
    const result = browserConfig(globals);
    expect(result.logLevel.name).toBe('INFO');
    expect(result.logFormat.name).toBe('TEXT');
    expect(result.masking).toBeDefined();
  });

  it('preserves statically inlined public configuration without a process shim', () => {
    const result = browserConfig({}, {
      'process.env.NEXT_PUBLIC_LOGGING_CONFIG': JSON.stringify(JSON.stringify({ logLevel: 'WARNING' }))
    });
    expect(result.logLevel.name).toBe('WARNING');
  });

  it('still prefers runtime overrides over configuration defaults', () => {
    expect(browserConfig({ process: { env: { LOG_LEVEL: 'debug' } } }).logLevel.name).toBe('DEBUG');
  });
});
