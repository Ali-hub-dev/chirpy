import { useCallback, useEffect, useReducer } from "react";
import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { apiFetch, LOGOUT_EVENT, TOKEN_KEY } from "../api/client";
import type { User } from "../types";
import { AuthContext } from "./AuthContext";
import type { AuthAction, AuthState } from "./AuthContext";

function authReducer(_state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "login":
      return { status: "authed", user: action.user };
    case "logout":
      return { status: "anon" };
  }
}

function initAuth(): AuthState {
  return localStorage.getItem(TOKEN_KEY) ? { status: "loading" } : { status: "anon" };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, undefined, initAuth);
  const queryClient = useQueryClient();

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    queryClient.clear(); // le cache contient les likes et favoris de l'utilisateur précédent
    dispatch({ type: "logout" });
  }, [queryClient]);

  // Au chargement de la page : le token trouvé est-il encore valable ?
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    const controller = new AbortController();

    async function checkSession() {
      try {
        const res = await apiFetch("/auth/me", { signal: controller.signal });
        const user: User = await res.json();
        dispatch({ type: "login", user });
      } catch (err) {
        // Requête annulée par le cleanup : ce n'est pas un refus du serveur.
        if (controller.signal.aborted) return;
        // TypeError = pas de réponse (backend arrêté, ou page quittée pendant la vérification) :
        // le token est peut-être encore bon, on le garde pour le prochain chargement.
        if (err instanceof TypeError) dispatch({ type: "logout" });
        else logout();
      }
    }

    void checkSession();
    return () => controller.abort();
  }, [logout]);

  // Bonus : apiFetch signale un token refusé pendant la session.
  useEffect(() => {
    window.addEventListener(LOGOUT_EVENT, logout);
    return () => window.removeEventListener(LOGOUT_EVENT, logout);
  }, [logout]);

  // login et register ne diffèrent que par la route et le corps envoyé.
  async function authenticate(path: string, body: Record<string, string>) {
    const res = await apiFetch(path, { method: "POST", body: JSON.stringify(body) });
    const { token, user }: { token: string; user: User } = await res.json();
    localStorage.setItem(TOKEN_KEY, token);
    queryClient.clear();
    dispatch({ type: "login", user });
  }

  function login(username: string, password: string) {
    return authenticate("/auth/login", { username, password });
  }

  function register(username: string, password: string, displayName: string) {
    return authenticate("/auth/register", { username, password, displayName });
  }

  const user = state.status === "authed" ? state.user : null;
  return (
    <AuthContext.Provider value={{ status: state.status, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
