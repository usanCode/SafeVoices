

import mongoose from "mongoose";

const storySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    isAnonymous: { type: Boolean, default: false },
    createdBy: { type: String, default: "anonymous" }
  },
  { timestamps: true }
);

export const Story = mongoose.model("Story", storySchema);
