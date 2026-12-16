import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  currentUserId: string | undefined;
  searchText: string;
  onlyFavorites: boolean;
  onToggleLike: (postId: string) => void;
  onToggleFavorite: (postId: string) => void;
}

export function Feed({
  posts,
  currentUserId,
  searchText,
  onlyFavorites,
  onToggleLike,
  onToggleFavorite,
}: FeedProps) {
  if (posts.length === 0) {
    const kind = onlyFavorites ? "favori" : "post";

    return (
      <div className="feed-empty">
        <p className="feed-empty__title" role="status">
          {searchText
            ? `Aucun ${kind} ne contient « ${searchText} »`
            : `Aucun ${kind} pour l’instant`}
        </p>
        {!searchText && !onlyFavorites && (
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
          isMine={post.author.id === currentUserId}
          onToggleLike={() => onToggleLike(post.id)}
          onToggleFavorite={() => onToggleFavorite(post.id)}
        />
      ))}
    </section>
  );
}
