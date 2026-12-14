import { Feed } from "./components/Feed";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { Suggestions } from "./components/Suggestions";
import { posts, users } from "./data/seed";

export default function App() {
  return (
    <Layout header={<Header />} sidebar={<Suggestions users={users} />}>
      <Feed posts={posts} />
    </Layout>
  );
}
