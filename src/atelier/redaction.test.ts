import assert from 'node:assert/strict';
import { test } from 'node:test';

import { redactPayload, redactString } from './redaction';

const MARKER = '[REDACTED_BY_ATELIER]';

test('bearer tokens are replaced, not just counted', () => {
  const { sanitized, redactedCount } = redactString('Authorization: Bearer abc.def-ghi_123');
  assert.equal(redactedCount, 1);
  assert.ok(sanitized.includes(MARKER));
  assert.ok(!sanitized.includes('abc.def-ghi_123'));
});

test('keyed secrets keep their key but lose the value', () => {
  const { sanitized } = redactString('api_key = "sk-abcdefghijklmnopqrstuvwxyz0123456789"');
  assert.ok(sanitized.startsWith('api_key'));
  assert.ok(!sanitized.includes('sk-abcdefghijklmnopqrstuvwxyz0123456789'));
});

test('bare secrets with no delimiter are removed', () => {
  // These previously incremented the counter while leaving the secret in place.
  for (const input of [
    'token sk-abcdefghijklmnopqrstuvwxyz0123456789 leaked',
    'export HF_TOKEN_SECRET',
    'NVIDIA_API_XYZ in logs',
    'jwt eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dBjftJeZ4CVPmB92K27uhbUJU1p1r_wW1gFWFOEjXk',
  ]) {
    const { sanitized, redactedCount } = redactString(input);
    assert.ok(redactedCount > 0, `expected a redaction for: ${input}`);
    assert.ok(sanitized.includes(MARKER), `expected marker for: ${input}`);
  }
});

test('ordinary text is left alone', () => {
  const { sanitized, redactedCount } = redactString('nothing secret here');
  assert.equal(redactedCount, 0);
  assert.equal(sanitized, 'nothing secret here');
});

test('payload redaction walks nested objects and sensitive key names', () => {
  const { sanitized, redactedCount } = redactPayload({
    auth_token: 'xyz',
    note: 'sk-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    nested: { password: 'hunter2', safe: 'visible' },
  });

  assert.equal(redactedCount, 3);
  assert.equal(sanitized.auth_token, MARKER);
  assert.equal(sanitized.note, MARKER);
  assert.equal((sanitized.nested as Record<string, string>).password, MARKER);
  assert.equal((sanitized.nested as Record<string, string>).safe, 'visible');
});
