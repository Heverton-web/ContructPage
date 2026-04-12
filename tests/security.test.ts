import { describe, it, expect } from 'bun:test';
import { sanitizeUrl } from '../utils/security';

describe('sanitizeUrl', () => {
    it('should allow valid http and https URLs', () => {
        expect(sanitizeUrl('http://example.com')).toBe('http://example.com');
        expect(sanitizeUrl('https://example.com/path?query=1')).toBe('https://example.com/path?query=1');
    });

    it('should allow relative URLs and anchors', () => {
        expect(sanitizeUrl('#registro')).toBe('#registro');
        expect(sanitizeUrl('/about')).toBe('/about');
        expect(sanitizeUrl('./contact')).toBe('./contact');
    });

    it('should block javascript: protocol', () => {
        expect(sanitizeUrl('javascript:alert(1)')).toBe('about:blank');
        expect(sanitizeUrl('JAVASCRIPT:alert(1)')).toBe('about:blank');
        expect(sanitizeUrl(' javascript:alert(1)')).toBe('about:blank');
        expect(sanitizeUrl('java\0script:alert(1)')).toBe('about:blank');
    });

    it('should block data: protocol', () => {
        expect(sanitizeUrl('data:text/html,<script>alert(1)</script>')).toBe('about:blank');
        expect(sanitizeUrl('DATA:text/html,...')).toBe('about:blank');
    });

    it('should block vbscript: protocol', () => {
        expect(sanitizeUrl('vbscript:msgbox("Hello")')).toBe('about:blank');
    });

    it('should handle whitespace and control characters in dangerous protocols', () => {
        expect(sanitizeUrl(' j a v a s c r i p t : alert(1)')).toBe('about:blank');
        expect(sanitizeUrl('javascript\n:alert(1)')).toBe('about:blank');
        expect(sanitizeUrl('javascript\r:alert(1)')).toBe('about:blank');
        expect(sanitizeUrl('javascript\t:alert(1)')).toBe('about:blank');
    });

    it('should return empty string for null/undefined/empty input', () => {
        expect(sanitizeUrl('')).toBe('');
        // @ts-ignore
        expect(sanitizeUrl(null)).toBe('');
        // @ts-ignore
        expect(sanitizeUrl(undefined)).toBe('');
    });
});
