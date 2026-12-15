import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import type { SortMode } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { SuggestionList } from "./components/SuggestionList";
import { currentUser, posts as initialPosts, users } from "./data/seed";
import type { Post } from "./types";

const sortByRecent = (a: Post, b: Post) =>
  Date.parse(b.createdAt) - Date.parse(a.createdAt);

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  const searchText = query.trim();
  const normalizedQuery = searchText.toLowerCase();
  const visiblePosts = posts
    .filter((post) => post.content.toLowerCase().includes(normalizedQuery))
    .toSorted(
      sortMode === "popular"
        ? (a, b) => b.likes - a.likes || sortByRecent(a, b)
        : sortByRecent,
    );
  const suggestedUsers = users.filter((user) => user.id !== currentUser.id);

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

  function toggleFollow(userId: string) {
    setFollowedIds((previousIds) =>
      previousIds.includes(userId)
        ? previousIds.filter((id) => id !== userId)
        : [...previousIds, userId],
    );
  }

  function handleDelete(postId: string) {
    setPosts((previousPosts) =>
      previousPosts.filter((post) => post.id !== postId || post.author.id !== currentUser.id),
    );
  }

  return (
    <Layout
      header={<Header followedCount={followedIds.length} />}
      sidebar={
        <SuggestionList
          users={suggestedUsers}
          followedIds={followedIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      <NewPostForm onCreate={handleCreate} />
      <FeedToolbar
        query={query}
        onQueryChange={setQuery}
        sortMode={sortMode}
        onSortChange={setSortMode}
      />
      <Feed
        posts={visiblePosts}
        searchText={searchText}
        onToggleLike={toggleLike}
        onDelete={handleDelete}
      />
    </Layout>
  );
}

export default App;
