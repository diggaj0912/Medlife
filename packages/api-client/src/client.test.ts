import { describe, expect, it, vi } from 'vitest';
import { ApiProblem, createApiClient, unwrap } from './index';

function jsonResponse(body: unknown, status = 200, contentType = 'application/json') {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': contentType } });
}

describe('createApiClient', () => {
  it('sends auth and language headers', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      jsonResponse({ appName: 'MEDIBYTE Healthcare', apiVersion: '0.1.0', otpLength: 6, otpResendSeconds: 30, currency: 'INR', languages: [] }),
    );
    const api = createApiClient({
      baseUrl: 'http://api.test/',
      getAccessToken: () => 'tok123',
      getLanguage: () => 'hi',
      fetch: fetchMock,
    });

    const meta = await unwrap(api.GET('/api/v1/meta'));

    expect(meta.otpLength).toBe(6);
    const req = fetchMock.mock.calls[0]?.[0] as Request;
    expect(req.url).toBe('http://api.test/api/v1/meta');
    expect(req.headers.get('Authorization')).toBe('Bearer tok123');
    expect(req.headers.get('Accept-Language')).toBe('hi');
  });

  it('omits Authorization when signed out', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse([]));
    const api = createApiClient({ baseUrl: 'http://api.test', getAccessToken: () => null, fetch: fetchMock });
    await unwrap(api.GET('/api/v1/meta/languages'));
    const req = fetchMock.mock.calls[0]?.[0] as Request;
    expect(req.headers.has('Authorization')).toBe(false);
  });

  it('throws ApiProblem with field errors on problem+json', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      jsonResponse(
        { type: 'x', title: 'Validation failed', status: 400, detail: 'One or more fields are invalid.', errors: [{ field: 'phone', message: 'must be 10 digits' }] },
        400,
        'application/problem+json',
      ),
    );
    const api = createApiClient({ baseUrl: 'http://api.test', fetch: fetchMock });

    const err = await unwrap(api.GET('/api/v1/meta')).catch((e: unknown) => e);

    expect(err).toBeInstanceOf(ApiProblem);
    const problem = err as ApiProblem;
    expect(problem.status).toBe(400);
    expect(problem.message).toBe('One or more fields are invalid.');
    expect(problem.fieldErrors()).toEqual({ phone: 'must be 10 digits' });
  });
});
