
const getEnvVar = (key: string, fallback?: string): string => {
  const value = import.meta.env[key] as string | undefined;
  if (value === undefined || value === '') {
    if (fallback !== undefined) return fallback;
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

const rawApiBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;

export const env = {
  apiBaseUrl: getEnvVar('VITE_API_BASE_URL', '/api'),
  hasApi: Boolean(rawApiBaseUrl && rawApiBaseUrl.length > 0),
} as const;
