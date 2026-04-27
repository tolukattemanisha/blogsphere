import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import UserCard from "../components/UserCard";
import "../styles/pages.css";

export default function UserProfile() {
  const { id } = useParams();

  const { data: user, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );

  const { data: posts } = useFetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${id}`
  );

  if (loading) return <p className="status">Loading…</p>;
  if (error) return <p className="status status--error">Something went wrong.</p>;

  return (
    <section className="page">
      <UserCard
        name={user.name}
        email={user.email}
        company={user.company}
        website={user.website}
      />

      <h2 className="page__subheading">Posts by {user.name}</h2>
      <ul className="user-posts">
        {(posts || []).map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}