import { currentUser } from "../data/seed";
import type { Post } from "../types";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  onToggleLike: () => void;
  onDelete: () => void;
}

export function PostCard({ post, onToggleLike, onDelete }: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      <PostBody content={post.content} />
      <PostActions
        likes={post.likes}
        comments={post.comments}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
      />
      {post.author.id === currentUser.id && (
        <button type="button" className="btn btn--outline btn--sm" onClick={onDelete}>
          Supprimer
        </button>
      )}
    </article>
  );
}
