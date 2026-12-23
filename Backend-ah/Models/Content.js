const mongoose = require("mongoose");

const ContentSchema = new mongoose.Schema({
  contentType: {
    type: String,
    required: true,
    enum: ["course", "pdf", "tool"] // Controls matching routing channels
  },
  title: { type: String, required: true },
  author: { type: String }, // Used for courses & PDFs (Maps to developer for tools)
  developer: { type: String }, // Secondary fallback string helper
  image: { type: String, required: true }, // Securely stores the Base64 image data stream
  videoUrl: { type: String }, // Path reference for local uploaded intro videos
  cloudLink: { type: String, required: true }, // Drive or Mega resource link storage
  description: { type: String, required: true }
}, { timestamps: true }); // Automatically injects createdAt and updatedAt timeline records

module.exports = mongoose.model("Content", ContentSchema);
