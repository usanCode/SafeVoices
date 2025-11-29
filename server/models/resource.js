

import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ["legal", "health", "hotline", "shelter", "general"],
      default: "general"
    },
    description: { type: String, required: true },
    link: { type: String }
  },
  { timestamps: true }
);

export const Resource = mongoose.model("Resource", resourceSchema);
