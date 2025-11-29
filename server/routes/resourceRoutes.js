

import express from "express";
import { Resource } from "../models/Resource.js";

const router = express.Router();

// Create a resource (later: protect this with admin auth)
router.post("/", async (req, res) => {
  try {
    const { title, category, description, link } = req.body;
    const resource = await Resource.create({
      title,
      category,
      description,
      link
    });

    res.status(201).json(resource);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error creating resource" });
  }
});

// Get all resources
router.get("/", async (req, res) => {
  try {
    const resources = await Resource.find().sort({ createdAt: -1 });
    res.json(resources);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching resources" });
  }
});

export default router;
