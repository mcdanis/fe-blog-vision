import React, { useState } from "react";
import posts from "../data/posts";

export default function Preview() {
  const published = posts.filter((p) => p.status === "published");
  const [page, setPage] = useState(1);
  const perPage = 2;
  const totalPages = Math.ceil(published.length / perPage);

  const current = published.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <h2>Preview Blog</h2>
      {current.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <small>{post.category}</small>
          <hr />
        </div>
      ))}
      <div>
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i} onClick={() => setPage(i + 1)}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
