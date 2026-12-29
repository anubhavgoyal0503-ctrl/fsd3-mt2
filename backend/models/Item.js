const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    itemName: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    reportType: {
      type: String,
      required: true,
      enum: ["Lost", "Found"],
    },
    category: {
      type: String,
      required: true,
      enum: ["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"],
    },
    location: { type: String, required: true, trim: true },
    reportDate: { type: Date, required: true },
    studentName: { type: String, required: true, trim: true },
    rollNumber: { type: String, required: true, trim: true },
    contactEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    status: {
      type: String,
      enum: ["Open", "Claimed", "Returned"],
      default: "Open",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
