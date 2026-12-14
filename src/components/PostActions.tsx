interface PostActionsProps {
  likes: number;
  comments: number;
}

export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <div>
      <button type="button">J’aime ({likes})</button>
      <button type="button">Commentaires ({comments})</button>
    </div>
  );
}