


import express from "express";
import { ContactRequest } from "../models/ContactRequest.js";

const router = express.Router();

// Create a contact request
router.post("/", async (req, res) => {
  try {
    const { name, email, message, preferredContactMethod } = req.body;

    const contact = await ContactRequest.create({
      name,
      email,
      message,
      preferredContactMethod
    });

    res.status(201).json(contact);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error creating contact request" });
  }
});

// (Optional) list contact requests – later restrict to admins
router.get("/", async (req, res) => {
  try {
    const contacts = await ContactRequest.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching contact requests" });
  }
});

export default router;
