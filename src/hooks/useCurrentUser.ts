import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { User } from "../types";

// L'utilisateur à qui appartient le token (alice, pour aujourd'hui).
export function useCurrentUser() {
  return useQuery({
    queryKey: ["me"],
    queryFn: async ({ signal }): Promise<User> => {
      const res = await apiFetch("/auth/me", { signal });
      return res.json();
    },
    retry: false, // un token refusé le sera aussi au deuxième essai
  });
}
