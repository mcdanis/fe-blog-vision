import React, { useState } from "react";
import Tabs from "../components/Tabs";
import Table from "../components/Table";
import postsData from "../data/posts";

export default function Dashboard() {
  const [posts, setPosts] = useState(postsData);
  const [activeTab, setActiveTab] = useState("published");

  const handleTrash = (id) => {
    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, status: "trashed" } : post
      )
    );
  };

  const filtered = posts.filter((p) => p.status === activeTab);

  return (
    <div>
      <h2>All Posts</h2>
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      <Table posts={filtered} onTrash={handleTrash} />
    </div>
  );
}
