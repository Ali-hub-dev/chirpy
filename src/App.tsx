import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { SuggestionList } from "./components/SuggestionList";
import { currentUser, posts as initialPosts, users } from "./data/seed";
import type { Post } from "./types";

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [query, setQuery] = useState("");

  const searchText = query.trim();
  const normalizedQuery = searchText.toLowerCase();
  const visiblePosts = posts.filter((post) =>
    post.content.toLowerCase().includes(normalizedQuery),
  );

  function toggleLike(postId: string) {
    setPosts((previousPosts) =>
      previousPosts.map((post) => {
        if (post.id !== postId) {
          return post;
        }

        return {
          ...post,
          likedByMe: !post.likedByMe,
          likes: post.likes + (post.likedByMe ? -1 : 1),
        };
      }),
    );
  }

  function handleCreate(content: string) {
    const newPost: Post = {
      id: crypto.randomUUID(),
      author: currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      likedByMe: false,
    };

    setPosts((previousPosts) => [newPost, ...previousPosts]);
  }

  return (
    <Layout header={<Header />} sidebar={<SuggestionList users={users} />}>
      <NewPostForm onCreate={handleCreate} />
      <FeedToolbar query={query} onQueryChange={setQuery} />
      <Feed posts={visiblePosts} searchText={searchText} onToggleLike={toggleLike} />
    </Layout>
  );
}

export default App;