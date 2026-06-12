// lib/api.ts
const API_BASE_URL = ""; // same origin


type HeaderRecord = Record<string, string>;

export type ApiError = {
  message: string;
  status?: number;
  details?: unknown;
};

async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  authToken?: string | null
): Promise<T> {
  const url = `${API_BASE_URL}${path}`;

  const baseHeaders: HeaderRecord = {
    "Content-Type": "application/json",
  };

  const mergedHeaders: HeaderRecord = {
    ...baseHeaders,
    ...(options.headers as HeaderRecord | undefined),
  };

  if (authToken) {
    mergedHeaders["Authorization"] = `Bearer ${authToken}`;
  }

  const res = await fetch(url, {
    ...options,
    headers: mergedHeaders,
  });

  const contentType = res.headers.get("content-type");
  const isJson = contentType && contentType.includes("application/json");
  const data = isJson ? await res.json() : null;

  if (!res.ok) {
    const error: ApiError = {
      message: (data && (data.message || data.error)) || "Something went wrong",
      status: res.status,
      details: data,
    };
    throw error;
  }

  return data as T;
}

export function apiGet<T>(path: string, token?: string | null) {
  return apiFetch<T>(path, { method: "GET" }, token);
}

export function apiPost<T>(path: string, body: unknown, token?: string | null) {
  return apiFetch<T>(
    path,
    {
      method: "POST",
      body: JSON.stringify(body),
    },
    token
  );
}

export function apiPatch<T>(
  path: string,
  body: unknown,
  token?: string | null
) {
  return apiFetch<T>(
    path,
    {
      method: "PATCH",
      body: JSON.stringify(body),
    },
    token
  );
}

export function apiDelete<T>(path: string, token?: string | null) {
  return apiFetch<T>(
    path,
    {
      method: "DELETE",
    },
    token
  );
}