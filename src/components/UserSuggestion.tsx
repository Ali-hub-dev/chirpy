import type { User } from "../types";
import { Avatar } from "./Avatar";

interface UserSuggestionProps {
  user: User;
}

export function UserSuggestion({ user }: UserSuggestionProps) {
  return (
    <li className="user-suggestion">
      <Avatar user={user} size={36} />
      <div>
        <strong>{user.displayName}</strong>
        <span>@{user.username}</span>
      </div>
      <button type="button" aria-label={`Suivre ${user.displayName}`}>Suivre</button>
    </li>
  );
}
