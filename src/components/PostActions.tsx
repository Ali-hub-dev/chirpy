interface PostActionsProps {
  likes: number;
  comments: number;
}

export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <div className="post-actions">
      <button type="button">J’aime ({likes})</button>
      <button type="button">Commentaires ({comments})</button>
    </div>
  );
}
