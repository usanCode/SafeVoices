

import { useState } from "react";
import { api } from "../api";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    preferredContactMethod: "email"
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/contacts", form);
      alert("Your request has been sent to our team.");
      setForm({
        name: "",
        email: "",
        message: "",
        preferredContactMethod: "email"
      });
    } catch (err) {
      console.error(err);
      alert("Error sending request");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: "1px solid #ccc", padding: "1rem", marginTop: "1rem" }}>
      <h2>Contact Professionals</h2>
      <div>
        <label>Name</label><br />
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "0.5rem" }}
        />
      </div>
      <div>
        <label>Email</label><br />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "0.5rem" }}
        />
      </div>
      <div>
        <label>Message</label><br />
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "0.5rem" }}
        />
      </div>
      <div>
        <label>Preferred contact method</label><br />
        <select
          name="preferredContactMethod"
          value={form.preferredContactMethod}
          onChange={handleChange}
          style={{ width: "100%", padding: "0.5rem" }}
        >
          <option value="email">Email</option>
          <option value="phone">Phone (if you include it in message)</option>
        </select>
      </div>
      <button type="submit" style={{ marginTop: "0.5rem", padding: "0.5rem 1rem" }}>
        Send
      </button>
    </form>
  );
}
