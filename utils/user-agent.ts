import pkg from '../package.json';

/**
 * Return the SDK's own version, taken from `package.json` at build time.
 *
 * The import is resolved and inlined when the package is bundled (rollup's
 * json plugin), so the published `lib/` and `es/` bundles do not need
 * `package.json`, `fs` or `__dirname` at runtime. That keeps the module usable
 * in ESM bundles and serverless runtimes (for example Cloudflare Workers),
 * where `__dirname` does not exist.
 */
export function getSdkVersion(): string {
    return pkg.version;
}

/**
 * Sanitize a caller-supplied `source` tag so it can be safely concatenated
 * into a User-Agent header. Non-token characters are replaced with '_'
 * and the result is clamped to 64 characters. Never throws.
 */
export function sanitizeSource(raw: string): string {
    return raw.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 64);
}

export function buildUserAgent(
    source?: string,
    opts?: { extraTags?: string[] }
): string {
    let ua = `oapi-node-sdk/${getSdkVersion()}`;
    if (source) {
        const clean = sanitizeSource(source);
        if (clean) ua += ` source/${clean}`;
    }
    if (opts?.extraTags) {
        for (const t of opts.extraTags) {
            const clean = sanitizeSource(t);
            if (clean) ua += ` ${clean}`;
        }
    }
    return ua;
}
