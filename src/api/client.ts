const API_URL = import.meta.env.VITE_API_URL;
export const TOKEN_KEY = "chirpy.token";
export const LOGOUT_EVENT = "chirpy:logout";

export async function apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const token = localStorage.getItem(TOKEN_KEY); // lu à chaque appel, pas une fois au chargement
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    // Un token a été envoyé et refusé : la session est finie, AuthProvider écoute cet événement.
    // Sans token, un 401 est juste un mauvais mot de passe sur /auth/login.
    if (res.status === 401 && token) window.dispatchEvent(new Event(LOGOUT_EVENT));
    const body: { error?: string } = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `HTTP ${res.status}`);
  }
  return res;
}

