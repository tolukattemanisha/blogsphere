import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import CommentCard from "../components/CommentCard";
import "../styles/pages.css";

export default function PostDetail() {
  const { id } = useParams();

  const { data: post, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );

  const { data: comments } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${id}/comments`
  );

  if (loading) return <p className="status">Loading…</p>;
  if (error) return <p className="status status--error">Something went wrong.</p>;

  return (
    <section className="page">
      <article className="post-detail">
        <h1 className="post-detail__title">{post.title}</h1>
        <p className="post-detail__meta">
          By <Link to={`/users/${post.userId}`}>User #{post.userId}</Link>
        </p>
        <p className="post-detail__body">{post.body}</p>
      </article>

      <section className="comments">
        <h2 className="comments__heading">Comments</h2>
        {(comments || []).map((card) => (
          <CommentCard
            key={card.id}
            name={card.name}
            email={card.email}
            body={card.body}
          />
        ))}
      </section>
    </section>
  );
}