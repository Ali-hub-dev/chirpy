interface PostBodyProps {
  content: string;
}

export function PostBody({ content }: PostBodyProps) {
  return <p>{content}</p>;
}
