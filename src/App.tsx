import { Feed } from "./components/Feed";
import { Header } from "./components/Header";
import { posts } from "./data/seed";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Feed posts={posts} />
      </main>
    </>
  );
}