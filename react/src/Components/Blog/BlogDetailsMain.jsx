import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function BlogDetailsMain() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      `http://localhost/aica/react-wp/wp-json/wp/v2/posts?slug=${slug}&_embed`
    )
      .then((res) => res.json())
      .then((data) => {
        setPost(data[0]);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Post not found</p>;

  const image =
    post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    "/assets/img/blog/placeholder.jpg";

  return (
    <section className="blog-details space">
      <div className="container">
        <h1>{post.title.rendered}</h1>

        <div className="blog-meta">
          {new Date(post.date).toDateString()}
        </div>

        <img src={image} alt={post.title.rendered} />

        <div
          className="blog-content"
          dangerouslySetInnerHTML={{
            __html: post.content.rendered,
          }}
        />
      </div>
    </section>
  );
}

export default BlogDetailsMain;
