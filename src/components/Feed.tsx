import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  searchText: string;
  onToggleLike: (postId: string) => void;
  onDelete: (postId: string) => void;
}

export function Feed({ posts, searchText, onToggleLike, onDelete }: FeedProps) {
  if (posts.length === 0) {
    return (
      <div className="feed-empty">
        <p className="feed-empty__title" role="status">
          {searchText ? `Aucun post ne contient « ${searchText} »` : "Aucun post pour l’instant"}
        </p>
        {!searchText && (
          <p className="feed-empty__text">Les nouveaux posts apparaîtront ici.</p>
        )}
      </div>
    );
  }

  return (
    <section className="feed" aria-label="Fil d’actualité">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onToggleLike={() => onToggleLike(post.id)}
          onDelete={() => onDelete(post.id)}
        />
      ))}
    </section>
  );
}
