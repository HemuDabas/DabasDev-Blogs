import mongoose, { Schema, Document } from "mongoose";

export interface IBlog extends Document {
  blogId: number;
  title: string;
  description: string;
  image: string; // Base64 encoded image or URL
  imageAlt: string;
  tags: string[];
  category: "All" | "Projects" | "Game Updates" | "Others";
  createdAt: Date;
}

const BlogSchema: Schema = new Schema({
  blogId: { type: Number, unique: true, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  imageAlt: { type: String, default: "" },
  tags: { type: [String], default: [] },
  category: { 
    type: String, 
    enum: ["All", "Projects", "Game Updates", "Others"], 
    default: "Others",
    required: true 
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Blog || mongoose.model<IBlog>("Blog", BlogSchema);
