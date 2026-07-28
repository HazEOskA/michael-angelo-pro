/**
 * Atelier Live v0.4 Redaction Boundary
 * Centralized secret & token sanitization engine.
 */

const REDACTED = '[REDACTED_BY_ATELIER]';

/**
 * `keyed` patterns carry a `key = value` shape, so only the value is replaced and
 * the key stays readable. Everything else is a bare secret and is replaced whole.
 */
const SECRET_PATTERNS: Array<{ pattern: RegExp; keyed?: boolean }> = [
  { pattern: /bearer\s+[a-zA-Z0-9_\-\.\~]+/gi },
  {
    pattern:
      /(?:api[_-]?key|secret[_-]?key|access[_-]?token|auth[_-]?token|password|credential|private[_-]?key)\s*[:=]\s*["']?([^\s"';,]+)["']?/gi,
    keyed: true,
  },
  { pattern: /HF_[A-Z0-9_]+/g },
  { pattern: /NVIDIA_[A-Z0-9_]+/g },
  { pattern: /sk-[a-zA-Z0-9]{32,}/g },
  { pattern: /eyJ[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}/g }, // JWT tokens
];

export interface RedactionResult<T> {
  sanitized: T;
  redactedCount: number;
}

export function redactString(input: string): RedactionResult<string> {
  if (!input) return { sanitized: input, redactedCount: 0 };

  let count = 0;
  let result = input;

  for (const { pattern, keyed } of SECRET_PATTERNS) {
    result = result.replace(pattern, (match) => {
      count++;
      if (/^bearer\s/i.test(match)) {
        return `Bearer ${REDACTED}`;
      }
      if (keyed) {
        // Keep the key name, drop everything after the delimiter.
        return match.replace(/([:=])[\s\S]*$/, `$1 "${REDACTED}"`);
      }
      return REDACTED;
    });
  }

  return { sanitized: result, redactedCount: count };
}

export function redactPayload<T extends Record<string, any>>(payload: T): RedactionResult<T> {
  if (!payload || typeof payload !== 'object') {
    return { sanitized: payload, redactedCount: 0 };
  }

  let totalRedacted = 0;
  const copy = JSON.parse(JSON.stringify(payload));

  function recursiveSanitize(obj: any) {
    if (typeof obj !== 'object' || obj === null) return;

    for (const key of Object.keys(obj)) {
      const lowerKey = key.toLowerCase();
      if (
        lowerKey.includes('token') ||
        lowerKey.includes('key') ||
        lowerKey.includes('secret') ||
        lowerKey.includes('password') ||
        lowerKey.includes('credential') ||
        lowerKey.includes('auth') ||
        lowerKey.includes('cookie')
      ) {
        if (typeof obj[key] === 'string' && obj[key].length > 0) {
          obj[key] = '[REDACTED_BY_ATELIER]';
          totalRedacted++;
        }
      } else if (typeof obj[key] === 'string') {
        const res = redactString(obj[key]);
        obj[key] = res.sanitized;
        totalRedacted += res.redactedCount;
      } else if (typeof obj[key] === 'object') {
        recursiveSanitize(obj[key]);
      }
    }
  }

  recursiveSanitize(copy);
  return { sanitized: copy as T, redactedCount: totalRedacted };
}
