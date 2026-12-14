import type { User } from "../types";
import { formatRelativeTime } from "../utils/date";
import { Avatar } from "./Avatar";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  const formattedDate = formatRelativeTime(createdAt);

  return (
    <header className="post-header">
      <Avatar user={author} />
      <div>
        <strong>{author.displayName}</strong>
        <p>@{author.username}</p>
        <time dateTime={createdAt}>{formattedDate}</time>
      </div>
    </header>
  );
}
