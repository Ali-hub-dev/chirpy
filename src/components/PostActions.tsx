import { BookmarkIcon, HeartIcon } from "./icons";
import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  liked: boolean;
  favorited: boolean;
  onToggleLike: () => void;
  onToggleFavorite: () => void;
}

export function PostActions({
  likes,
  liked,
  favorited,
  onToggleLike,
  onToggleFavorite,
}: PostActionsProps) {
  return (
    <div className="post-actions">
      <button
        type="button"
        className="post-actions__btn"
        aria-label={`${likes} mentions J’aime`}
        aria-pressed={liked}
        onClick={onToggleLike}
      >
        <HeartIcon />
        <span>{likes}</span>
      </button>
      <button
        type="button"
        className="post-actions__btn"
        aria-label="Favori"
        aria-pressed={favorited}
        onClick={onToggleFavorite}
      >
        <BookmarkIcon />
      </button>
    </div>
  );
}
