import { env } from '../../config/env';

export class ApiError extends Error {
  readonly status: number;
  readonly detail?: string;

  constructor(status: number, message: string, detail?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail;
  }
}

/**
 * Thin fetch wrapper used by every service that talks to the .NET API —
 * components never call fetch directly. The site only reads public
 * endpoints, so no token or cookie is sent. Failures become ApiError with
 * the backend's ProblemDetails message.
 */
export const apiFetch = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  const { headers, ...rest } = options;

  const response = await fetch(`${env.apiBaseUrl}${path}`, {
    ...rest,
    credentials: 'omit',
    headers: { Accept: 'application/json', ...headers },
  });

  if (!response.ok) {
    const problem = await response.json().catch(() => null);
    throw new ApiError(
      response.status,
      problem?.title ?? `Erro inesperado (HTTP ${response.status})`,
      problem?.detail,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
};
