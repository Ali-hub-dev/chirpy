import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const lina: User = {
  id: "u-3",
  username: "lina",
  displayName: "Lina Amrani",
  avatarUrl: "",
  bio: "J’apprends React et TypeScript.",
};

export const users: User[] = [alice, bob, lina];

export const posts: Post[] = [
  {
    kind: "text",
    id: "p-1",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
  },
  {
    kind: "text",
    id: "p-2",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
  },
  {
    kind: "text",
    id: "p-3",
    author: lina,
    content: "J’ai créé mon premier composant React !",
    createdAt: "2026-12-14T09:30:00Z",
    likes: 12,
    comments: 2,
  },
  {
    kind: "text",
    id: "p-4",
    author: alice,
    content: "Les props me permettent de réutiliser la même carte pour chaque post.",
    createdAt: "2026-12-14T10:00:00Z",
    likes: 8,
    comments: 1,
  },
  {
    kind: "image",
    id: "p-5",
    imageUrl: `${import.meta.env.BASE_URL}images/paysage.png`,
    imageAlt: "Deux sommets au bord d’un lac sous un ciel rose.",
    author: lina,
    content: "Mon premier post avec une image !",
    createdAt: "2026-12-14T10:20:00Z",
    likes: 5,
    comments: 0,
  },
];
