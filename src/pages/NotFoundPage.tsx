import { Link } from "react-router";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";

export function NotFoundPage() {
  return (
    <Layout header={<Header />}>
      <div className="feed-status">
        <h2>Page introuvable</h2>
        <p>
          <Link to="/feed">Retour au fil</Link>
        </p>
      </div>
    </Layout>
  );
}
