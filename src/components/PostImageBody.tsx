import "./PostImageBody.css";

interface PostImageBodyProps {
  content: string;
  imageUrl: string;
  imageAlt: string;
}

export function PostImageBody({ content, imageUrl, imageAlt }: PostImageBodyProps) {
  return (
    <figure className="post-image">
      <img src={imageUrl} alt={imageAlt} width={800} height={400} />
      <figcaption>{content}</figcaption>
    </figure>
  );
}
