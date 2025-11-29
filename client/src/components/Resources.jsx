

import { useEffect, useState } from "react";
import { api } from "../api";

export default function Resources() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const res = await api.get("/resources");
        setResources(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchResources();
  }, []);

  return (
    <div>
      <h2>Help & Resources</h2>
      {resources.length === 0 && <p>No resources yet. (Add via API or admin UI later.)</p>}
      {resources.map((r) => (
        <div key={r._id} style={{ border: "1px solid #ddd", padding: "0.75rem", marginBottom: "0.75rem" }}>
          <strong>{r.title}</strong> ({r.category})<br />
          <span>{r.description}</span><br />
          {r.link && (
            <a href={r.link} target="_blank" rel="noreferrer">
              Visit link
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
