interface PostProps {
  content: string;
}

export function Post({ content }: PostProps) {     // 1. PascalCase
  return <div className="post">{content}</div>;    // 2. className
}