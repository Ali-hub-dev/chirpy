import { useState } from "react";
import { useDeletePost } from "../hooks/useDeletePost";
import type { Post } from "../types";
import { EditPostForm } from "./EditPostForm";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  isMine: boolean;
  onToggleLike: () => void;
  onToggleFavorite: () => void;
}

export function PostCard({ post, isMine, onToggleLike, onToggleFavorite }: PostCardProps) {
  // Local à la carte : aucun autre composant n'en a besoin.
  const [isEditing, setIsEditing] = useState(false);
  const deletePost = useDeletePost();

  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {isEditing ? (
        <EditPostForm post={post} onClose={() => setIsEditing(false)} />
      ) : (
        <PostBody content={post.content} />
      )}
      <PostActions
        likes={post.likes}
        liked={post.likedByMe}
        favorited={post.favoritedByMe}
        onToggleLike={onToggleLike}
        onToggleFavorite={onToggleFavorite}
      />
      {isMine && !isEditing && (
        <div className="post-card__owner">
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => setIsEditing(true)}
            disabled={deletePost.isPending}
          >
            Modifier
          </button>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => deletePost.mutate(post.id)}
            disabled={deletePost.isPending}
          >
            {deletePost.isPending ? "Suppression…" : "Supprimer"}
          </button>
        </div>
      )}
      {deletePost.error && (
        <p className="error-message" role="alert">
          Suppression impossible : {deletePost.error.message}
        </p>
      )}
    </article>
  );
}
