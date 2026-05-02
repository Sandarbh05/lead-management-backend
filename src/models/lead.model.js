import mongoose, { Schema } from "mongoose";

const leadSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    mobile: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    service: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    budget: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["New", "Interested", "Converted", "Rejected"],
      default: "New",
      index: true,
    },
    notes: {
      type: String,
      trim: true,
    },
    source: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index (important for filtering performance)
leadSchema.index({ city: 1, status: 1, service: 1 });

export const Lead = mongoose.model("Lead", leadSchema);