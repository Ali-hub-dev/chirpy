import { Link } from "react-router";
import type { User } from "../types";
import { Avatar } from "./Avatar";

interface UserRowProps {
  user: User;
  followed: boolean;
  onToggleFollow: () => void;
}

export function UserRow({ user, followed, onToggleFollow }: UserRowProps) {
  const actionLabel = followed ? "Suivi" : "Suivre";

  return (
    <div className="user-row">
      <Avatar user={user} size={40} />
      <div className="user-row__meta">
        <Link to={`/profile/${user.username}`} className="user-row__name">
          {user.displayName}
        </Link>
        <span className="user-row__handle">@{user.username}</span>
      </div>
      <button
        type="button"
        className="btn btn--outline btn--sm"
        aria-label={`${actionLabel} — ${user.displayName}`}
        aria-pressed={followed}
        onClick={onToggleFollow}
      >
        {actionLabel}
      </button>
    </div>
  );
}
