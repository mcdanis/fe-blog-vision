import React from "react";
import PostForm from "../components/PostForm";

export default function AddNew() {
  const handleSubmit = (data) => {
    console.log("Artikel baru:", data);
    // bisa push ke state global / context / backend
  };

  return (
    <div>
      <h2>Add New Post</h2>
      <PostForm onSubmit={handleSubmit} />
    </div>
  );
}
