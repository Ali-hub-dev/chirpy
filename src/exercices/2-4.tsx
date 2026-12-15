import { useState } from "react";
import type { ChangeEvent } from "react";
import type { Post } from "../types";

interface SearchablePostsProps {
  posts: Post[];
}

export function SearchablePosts({ posts }: SearchablePostsProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const results = posts.filter((post) =>
    post.content.toLowerCase().includes(normalizedQuery),
  );

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setQuery(event.currentTarget.value);
  }

  return (
    <>
      <label>
        Rechercher une publication
        <input type="search" value={query} onChange={handleChange} />
      </label>
      <ul>
        {results.map((post) => (
          <li key={post.id}>{post.content}</li>
        ))}
      </ul>
    </>
  );
}