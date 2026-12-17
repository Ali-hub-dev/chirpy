import { useParams } from "react-router";
import { Avatar } from "../components/Avatar";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../hooks/usePosts";
import { useToggleFavorite } from "../hooks/useToggleFavorite";
import { useToggleLike } from "../hooks/useToggleLike";
import "./ProfilePage.css";

export function ProfilePage() {
  const { username } = useParams(); // string | undefined
  const { user: me } = useAuth();
  // Même query ["posts"] que le fil : un post créé là-bas apparaît donc ici aussi.
  const { data: posts = [], isPending, error } = usePosts();
  const toggleLike = useToggleLike();
  const toggleFavorite = useToggleFavorite();

  // Valeurs dérivées.
  const userPosts = posts.filter((post) => post.author.username === username);
  const totalLikes = userPosts.reduce((total, post) => total + post.likes, 0);
  // L'API ne cherche pas un utilisateur par nom : on lit l'auteur de son premier post.
  // Sans post, on ne connaît que son propre profil.
  const profile = userPosts[0]?.author ?? (me?.username === username ? me : null);
  const toggleError = toggleLike.error ?? toggleFavorite.error;

  if (isPending) {
    return (
      <Layout header={<Header />}>
        <p className="feed-status">Chargement…</p>
      </Layout>
    );
  }

  if (error && posts.length === 0) {
    return (
      <Layout header={<Header />}>
        <p className="feed-status" role="alert">Erreur : {error.message}</p>
      </Layout>
    );
  }

  return (
    <Layout header={<Header />}>
      <section className="profile" aria-labelledby="profile-name">
        {profile && <Avatar user={profile} size={72} />}
        <div>
          <h2 id="profile-name" className="profile__name">
            {profile ? profile.displayName : `@${username}`}
          </h2>
          {profile && <p className="profile__handle">@{profile.username}</p>}
          {profile?.bio && <p>{profile.bio}</p>}
          <p className="profile__stats">
            {userPosts.length} {userPosts.length > 1 ? "posts" : "post"} · {totalLikes}{" "}
            {totalLikes > 1 ? "likes reçus" : "like reçu"}
          </p>
        </div>
      </section>
      {toggleError && (
        <p className="error-message" role="alert">
          Action impossible : {toggleError.message}
        </p>
      )}
      <Feed
        posts={userPosts}
        currentUserId={me?.id}
        searchText=""
        onlyFavorites={false}
        onToggleLike={(postId) => toggleLike.mutate(postId)}
        onToggleFavorite={(postId) => toggleFavorite.mutate(postId)}
      />
    </Layout>
  );
}
