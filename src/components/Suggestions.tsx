import "./Suggestions.css";
import type { User } from "../types";
import { UserSuggestion } from "./UserSuggestion";

interface SuggestionsProps {
  users: User[];
}

export function Suggestions({ users }: SuggestionsProps) {
  return (
    <section className="suggestions">
      <h2>Qui suivre</h2>
      <ul>
        {users.map((user) => (
          <UserSuggestion key={user.id} user={user} />
        ))}
      </ul>
    </section>
  );
}
