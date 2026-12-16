// Ces types décrivent ce que renvoie l'API : la source de vérité est le backend.
export interface User {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  createdAt: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;
  favoritedByMe: boolean;
}
