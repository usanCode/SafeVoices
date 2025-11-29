

import { useState } from "react";
import { api } from "../api";

export default function StoryForm({ onStoryCreated }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [createdBy, setCreatedBy] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/stories", {
        title,
        content,
        isAnonymous,
        createdBy: isAnonymous ? undefined : createdBy
      });
      onStoryCreated(res.data);
      setTitle("");
      setContent("");
      setCreatedBy("");
      setIsAnonymous(true);
    } catch (err) {
      console.error(err);
      alert("Error submitting story");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: "1px solid #ccc", padding: "1rem", marginBottom: "1rem" }}>
      <h2>Share Your Story</h2>
      <p style={{ fontSize: "0.9rem", color: "#555" }}>
        This space is for sharing experiences related to gender-based violence.  
        Please avoid including real names or identifying details.
      </p>
      <div>
        <label>Title</label><br />
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: "100%", padding: "0.5rem" }}
        />
      </div>
      <div>
        <label>Story</label><br />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows={5}
          style={{ width: "100%", padding: "0.5rem" }}
        />
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={isAnonymous}
            onChange={(e) => setIsAnonymous(e.target.checked)}
          />{" "}
          Post anonymously
        </label>
      </div>
      {!isAnonymous && (
        <div>
          <label>Your name (or nickname)</label><br />
          <input
            value={createdBy}
            onChange={(e) => setCreatedBy(e.target.value)}
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </div>
      )}
      <button type="submit" style={{ marginTop: "0.5rem", padding: "0.5rem 1rem" }}>
        Submit Story
      </button>
    </form>
  );
}
