



import { useEffect, useState } from "react";
import { api } from "./api";
import StoryForm from "./components/StoryForm";
import StoryList from "./components/StoryList";
import Resources from "./components/Resources";
import ContactForm from "./components/ContactForm";

function App() {
  const [stories, setStories] = useState([]);
  const [activeTab, setActiveTab] = useState("stories");

  const fetchStories = async () => {
    try {
      const res = await api.get("/stories");
      setStories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStories();
  }, []);

  const handleStoryCreated = (newStory) => {
    setStories((prev) => [newStory, ...prev]);
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "1rem" }}>
      <header style={{ marginBottom: "1rem" }}>
        <h1>SafeVoices</h1>
        <p>A safe space to share experiences, learn, and connect to support.</p>
      </header>

      {/* Tabs */}
      <nav style={{ marginBottom: "1rem" }}>
        <button onClick={() => setActiveTab("stories")} style={{ marginRight: "0.5rem" }}>
          Stories
        </button>
        <button onClick={() => setActiveTab("resources")} style={{ marginRight: "0.5rem" }}>
          Resources
        </button>
        <button onClick={() => setActiveTab("contact")} style={{ marginRight: "0.5rem" }}>
          Contact Professionals
        </button>
        <button onClick={() => setActiveTab("chat")}>
          Chat Room (coming soon)
        </button>
      </nav>

      {/* Content */}
      {activeTab === "stories" && (
        <>
          <StoryForm onStoryCreated={handleStoryCreated} />
          <StoryList stories={stories} />
        </>
      )}

      {activeTab === "resources" && <Resources />}

      {activeTab === "contact" && <ContactForm />}

      {activeTab === "chat" && (
        <div style={{ border: "1px solid #ccc", padding: "1rem" }}>
          <h2>Chat Room</h2>
          <p>
            Here we will later add real-time chat with experts and other users
            (using something like Socket.io). For now, focus on stories and resources.
          </p>
        </div>
      )}

      <footer style={{ marginTop: "2rem", fontSize: "0.8rem", color: "#555" }}>
        <p>
          If you are in immediate danger, please contact local emergency services or
          a trusted hotline in your country.
        </p>
      </footer>
    </div>
  );
}

export default App;
