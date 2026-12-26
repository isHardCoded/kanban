type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export async function request<T>(
  url: string,
  method: HttpMethod = "GET",
  body?: unknown,
  options?: RequestInit
): Promise<T> {
  const headers = new Headers(options?.headers);

  if (body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch("/api" + url, {
    ...options,
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));

    throw new Error(data.error ?? `Ошибка ${res.status}`);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json();
}

export const api = {
  get<T>(url: string, options?: RequestInit) {
    return request<T>(url, "GET", undefined, options);
  },

  post<T>(url: string, body: unknown, options?: RequestInit) {
    return request<T>(url, "POST", body, options);
  },

  put<T>(url: string, body: unknown, options?: RequestInit) {
    return request<T>(url, "PUT", body, options);
  },

  patch<T>(url: string, body: unknown, options?: RequestInit) {
    return request<T>(url, "PATCH", body, options);
  },

  delete<T = void>(url: string, options?: RequestInit) {
    return request<T>(url, "DELETE", undefined, options);
  },
};