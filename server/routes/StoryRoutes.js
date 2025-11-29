

import express from "express";
import { Story } from "../models/Story.js";

const router = express.Router();

// Create a new story
router.post("/", async (req, res) => {
  try {
    const { title, content, isAnonymous, createdBy } = req.body;

    const story = await Story.create({
      title,
      content,
      isAnonymous: !!isAnonymous,
      createdBy: isAnonymous ? "anonymous" : createdBy || "anonymous"
    });

    res.status(201).json(story);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error creating story" });
  }
});

// Get all stories (public)
router.get("/", async (req, res) => {
  try {
    const stories = await Story.find().sort({ createdAt: -1 });
    res.json(stories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching stories" });
  }
});

export default router;
