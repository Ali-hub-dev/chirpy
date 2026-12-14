import type { User } from "../types";
import { Avatar } from "./Avatar";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  const formattedDate = new Date(createdAt).toLocaleString("fr-FR", {
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <header>
      <Avatar user={author} />
      <div>
        <strong>{author.displayName}</strong>
        <p>@{author.username}</p>
        <time dateTime={createdAt}>{formattedDate}</time>
      </div>
    </header>
  );
}