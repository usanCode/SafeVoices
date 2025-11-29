
import mongoose from "mongoose";

const contactRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    preferredContactMethod: { type: String, default: "email" }
  },
  { timestamps: true }
);

export const ContactRequest = mongoose.model(
  "ContactRequest",
  contactRequestSchema
);
