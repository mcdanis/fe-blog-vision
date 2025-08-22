import React from "react";
import { useParams } from "react-router-dom";
import PostForm from "../components/PostForm";
import posts from "../data/posts";

export default function EditPost() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id));

  const handleSubmit = (data) => {
    console.log("Update post:", data);
    // update state global atau API
  };

  return (
    <div>
      <h2>Edit Post</h2>
      <PostForm onSubmit={handleSubmit} initialData={post} />
    </div>
  );
}
