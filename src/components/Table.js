import React from "react";
import { Link } from "react-router-dom";

export default function Table({ posts, onTrash }) {
  return (
    <table border="1" width="100%">
      <thead>
        <tr>
          <th>Title</th>
          <th>Category</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {posts.map((post) => (
          <tr key={post.id}>
            <td>{post.title}</td>
            <td>{post.category}</td>
            <td>
              <Link to={`/edit/${post.id}`}>✏️</Link>
              <button onClick={() => onTrash(post.id)}>🗑️</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
