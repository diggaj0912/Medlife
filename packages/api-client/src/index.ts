import createClient, { type Client, type Middleware } from 'openapi-fetch';
import type { components, paths } from './schema.gen';

export type { components, paths };
/** All API schemas, e.g. `Schemas['AppMeta']`. */
export type Schemas = components['schemas'];
export type ApiClient = Client<paths>;

/** RFC 7807 problem body as returned by the API. */
export interface ProblemBody {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  requestId?: string;
  errors?: Array<{ field: string; message: string }>;
}

/** Error thrown by `unwrap` for non-2xx responses; carries the parsed problem+json body. */
export class ApiProblem extends Error {
  readonly status: number;
  readonly problem: ProblemBody;

  constructor(status: number, problem: ProblemBody) {
    super(problem.detail ?? problem.title ?? `Request failed with status ${status}`);
    this.name = 'ApiProblem';
    this.status = status;
    this.problem = problem;
  }

  /** Field-level validation messages keyed by field name (for React Hook Form `setError`). */
  fieldErrors(): Record<string, string> {
    return Object.fromEntries((this.problem.errors ?? []).map((e) => [e.field, e.message]));
  }
}

type MaybePromise<T> = T | Promise<T>;

export interface ApiClientOptions {
  baseUrl: string;
  /** Returns the current access token, if signed in. */
  getAccessToken?: () => MaybePromise<string | null | undefined>;
  /** Returns the active UI language for `Accept-Language` (e.g. "hi"). */
  getLanguage?: () => string;
  fetch?: typeof globalThis.fetch;
}

export function createApiClient(options: ApiClientOptions): ApiClient {
  const client = createClient<paths>({
    baseUrl: options.baseUrl.replace(/\/$/, ''),
    ...(options.fetch ? { fetch: options.fetch } : {}),
  });

  const headers: Middleware = {
    async onRequest({ request }) {
      const lang = options.getLanguage?.();
      if (lang) request.headers.set('Accept-Language', lang);
      const token = await options.getAccessToken?.();
      if (token) request.headers.set('Authorization', `Bearer ${token}`);
      return request;
    },
  };
  client.use(headers);
  return client;
}

/**
 * Turns an openapi-fetch result into data-or-throw, so TanStack Query sees a proper rejected promise.
 *
 * ```ts
 * const meta = await unwrap(api.GET('/api/v1/meta'));
 * ```
 */
export async function unwrap<T>(
  result: Promise<{ data?: T; error?: unknown; response: Response }>,
): Promise<T> {
  const { data, error, response } = await result;
  if (response.ok && data !== undefined) return data;
  const problem: ProblemBody =
    error && typeof error === 'object' ? (error as ProblemBody) : { status: response.status };
  throw new ApiProblem(response.status, problem);
}
