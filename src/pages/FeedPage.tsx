import { useState } from "react";
import { Feed } from "../components/Feed";
import { FeedToolbar } from "../components/FeedToolbar";
import type { SortMode } from "../components/FeedToolbar";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { NewPostForm } from "../components/NewPostForm";
import { SuggestionList } from "../components/SuggestionList";
import { useAuth } from "../context/AuthContext";
import { useCreatePost } from "../hooks/useCreatePost";
import { usePosts } from "../hooks/usePosts";
import { useToggleFavorite } from "../hooks/useToggleFavorite";
import { useToggleLike } from "../hooks/useToggleLike";
import type { Post, User } from "../types";

const sortByRecent = (a: Post, b: Post) =>
  Date.parse(b.createdAt) - Date.parse(a.createdAt);

// L'API n'a pas de route « liste des utilisateurs » : on prend les auteurs des posts, sans doublon.
function getAuthors(posts: Post[]): User[] {
  const authorsById = new Map(posts.map((post) => [post.author.id, post.author]));
  return [...authorsById.values()].toSorted((a, b) => a.displayName.localeCompare(b.displayName));
}

export function FeedPage() {
  const { user: me } = useAuth();

  // Données du serveur : TanStack Query.
  const { data: posts = [], isPending, error } = usePosts();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const toggleFavorite = useToggleFavorite();

  // État de l'interface : useState.
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  // Valeurs dérivées.
  const searchText = query.trim();
  const normalizedQuery = searchText.toLowerCase();
  const visiblePosts = posts
    .filter((post) => !onlyFavorites || post.favoritedByMe)
    .filter((post) => post.content.toLowerCase().includes(normalizedQuery))
    .toSorted(
      sortMode === "popular"
        ? (a, b) => b.likes - a.likes || sortByRecent(a, b)
        : sortByRecent,
    );
  const suggestedUsers = getAuthors(posts).filter((user) => user.id !== me?.id);
  const toggleError = toggleLike.error ?? toggleFavorite.error;

  function handleCreate(content: string, onCreated: () => void) {
    createPost.mutate(content, { onSuccess: onCreated });
  }

  function toggleFollow(userId: string) {
    setFollowedIds((previousIds) =>
      previousIds.includes(userId)
        ? previousIds.filter((id) => id !== userId)
        : [...previousIds, userId],
    );
  }

  if (isPending) {
    return (
      <Layout header={<Header />}>
        <p className="feed-status">Chargement…</p>
      </Layout>
    );
  }

  // Si un rechargement échoue, on garde les posts déjà en cache à l'écran.
  if (error && posts.length === 0) {
    return (
      <Layout header={<Header />}>
        <p className="feed-status" role="alert">Erreur : {error.message}</p>
      </Layout>
    );
  }

  return (
    <Layout
      header={<Header />}
      sidebar={
        <>
          <SuggestionList
            users={suggestedUsers}
            followedIds={followedIds}
            onToggleFollow={toggleFollow}
          />
          <p className="suggestions__count" aria-live="polite">
            Vous suivez {followedIds.length} {followedIds.length === 1 ? "compte" : "comptes"}
          </p>
        </>
      }
    >
      {error && (
        <p className="error-message" role="alert">
          Le fil n’a pas pu être actualisé : {error.message}
        </p>
      )}
      <NewPostForm
        onCreate={handleCreate}
        isPending={createPost.isPending}
        serverError={createPost.error?.message ?? null}
      />
      <FeedToolbar
        query={query}
        onQueryChange={setQuery}
        sortMode={sortMode}
        onSortChange={setSortMode}
        onlyFavorites={onlyFavorites}
        onOnlyFavoritesChange={setOnlyFavorites}
      />
      {toggleError && (
        <p className="error-message" role="alert">
          Action impossible : {toggleError.message}
        </p>
      )}
      <Feed
        posts={visiblePosts}
        currentUserId={me?.id}
        searchText={searchText}
        onlyFavorites={onlyFavorites}
        onToggleLike={(postId) => toggleLike.mutate(postId)}
        onToggleFavorite={(postId) => toggleFavorite.mutate(postId)}
      />
    </Layout>
  );
}
