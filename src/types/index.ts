export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
}

interface PostBase {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
  comments: number;
}

export type Post = PostBase & (
  | { kind: "text" }
  | { kind: "image"; imageUrl: string; imageAlt: string }
);
