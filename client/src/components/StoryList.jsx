

export default function StoryList({ stories }) {
  return (
    <div>
      <h2>Stories</h2>
      {stories.length === 0 && <p>No stories yet.</p>}
      {stories.map((story) => (
        <div key={story._id} style={{ border: "1px solid #ddd", padding: "0.75rem", marginBottom: "0.75rem" }}>
          <h3>{story.title}</h3>
          <p style={{ whiteSpace: "pre-wrap" }}>{story.content}</p>
          <p style={{ fontSize: "0.8rem", color: "#555" }}>
            By: {story.isAnonymous ? "Anonymous" : story.createdBy || "Anonymous"} |{" "}
            {new Date(story.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
