import "./Avatar.css";
import type { User } from "../types";

interface AvatarProps {
  user: User;
  size?: number;
}

export function Avatar({ user, size = 48 }: AvatarProps) {
  if (user.avatarUrl) {
    return <img className="avatar" src={user.avatarUrl} alt="" width={size} height={size} />;
  }

  const initials = user.displayName.trim().split(/\s+/)
    .slice(0, 2).map((word) => word.charAt(0)).join("").toUpperCase();

  return (
    <span className="avatar avatar--initials" style={{ width: size, height: size }} aria-hidden="true">
      {initials}
    </span>
  );
}
