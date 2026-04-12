/**
 * Sanitizes a URL to prevent XSS attacks via javascript:, data:, or vbscript: protocols.
 * @param url The URL to sanitize
 * @returns The sanitized URL or 'about:blank' if dangerous
 */
export const sanitizeUrl = (url: string): string => {
    if (!url) return '';

    // Remove control characters and whitespace
    const sanitizedUrl = url.replace(/[\u0000-\u001F\u007F-\u009F\s]/g, '');

    // Check for dangerous protocols
    const dangerousProtocols = /^(javascript:|data:|vbscript:)/i;

    if (dangerousProtocols.test(sanitizedUrl)) {
        return 'about:blank';
    }

    return url;
};
