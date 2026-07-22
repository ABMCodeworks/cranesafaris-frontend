const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

export function assetUrl(url: string) {
  if (!url || /^(https?:|data:|blob:)/.test(url)) return url;
  if (API_URL && (url.startsWith("/uploads/") || url.startsWith("/images/gallery/") || url.startsWith("/images/team/") || url.startsWith("/images/profiles/"))) return `${API_URL}${url}`;
  return url;
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("crane-admin-token");
  const isFormData = options.body instanceof FormData;
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api${path}`, {
      ...options,
      headers: {
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error("The backend API is unavailable. Start the full local preview with ./preview.sh.");
  }
  const body = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw new Error(body?.message ?? "The request could not be completed.");
  return body as T;
}
