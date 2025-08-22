import React, { useState } from "react";

export default function PostForm({ onSubmit, initialData }) {
  const [form, setForm] = useState(
    initialData || { title: "", content: "", category: "" }
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (status) => {
    onSubmit({ ...form, status });
  };

  return (
    <div>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      />
      <textarea
        name="content"
        placeholder="Content"
        value={form.content}
        onChange={handleChange}
      />
      <input
        type="text"
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
      />
      <div>
        <button onClick={() => handleSubmit("published")}>Publish</button>
        <button onClick={() => handleSubmit("draft")}>Draft</button>
      </div>
    </div>
  );
}
