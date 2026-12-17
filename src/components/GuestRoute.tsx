import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import type { Location } from "react-router";
import { useAuth } from "../context/AuthContext";

// L'inverse de ProtectedRoute : /login et /register sont réservées aux visiteurs.
// Dès que l'utilisateur est connecté, il repart vers la page demandée au départ, sinon /feed.
export function GuestRoute({ children }: { children: ReactNode }) {
  const { status } = useAuth();
  const location = useLocation();
  const from = (location.state as { from?: Location } | null)?.from ?? "/feed";

  if (status === "loading") return <p className="feed-status">Vérification de la session…</p>;
  if (status === "authed") return <Navigate to={from} replace />;
  return children;
}
