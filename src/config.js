const DEFAULT_API_URL = 'http://127.0.0.1:8000/api/chat/';

export function resolveApiUrl() {
  const configuredUrl = import.meta.env.VITE_API_URL?.trim();
  return configuredUrl || DEFAULT_API_URL;
}

export const API_URL = resolveApiUrl();