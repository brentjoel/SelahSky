import assert from "node:assert/strict";
import test from "node:test";
import { registerHooks } from "node:module";
registerHooks({ resolve(specifier, context, nextResolve) {
  return nextResolve(specifier.startsWith('.') && !/\.[a-z]+$/i.test(specifier) ? `${specifier}.ts` : specifier, context);
} });
const { createOperationalMonitor } = await import("../lib/operational-monitor.ts");
const { resolveSiteUrl } = await import("../lib/site-url.ts");

test("operational warnings accept only the fixed code and throttle without error payloads", () => {
  let now = 0;
  const output = [];
  const report = createOperationalMonitor(code => output.push(code), () => now);
  report('server_error'); report('server_error');
  report('https://TEST_SECRET'); report({ note: 'TEST_PRIVATE' });
  now = 60_000; report('server_error');
  assert.deepEqual(output, ['server_error', 'server_error']);
});

test("site origin is configurable and rejects secret-bearing or unsafe URLs", () => {
  assert.equal(resolveSiteUrl(undefined).href, 'http://localhost:3000/');
  assert.equal(resolveSiteUrl('https://example.com/').href, 'https://example.com/');
  for (const value of ['javascript:alert(1)', 'http://example.com', 'https://user:secret@example.com', 'https://example.com/?note=private', 'https://example.com/#private', 'https://example.com/path', 'invalid']) assert.throws(() => resolveSiteUrl(value));
});
