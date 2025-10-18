import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const userSchema = new mongoose.Schema({
  id: { type: String, default: uuidv4 },
  username: { type: String, required: true },
  age: { type: Number, required: true },
  hobbies: { type: [String], required: true },
  friends: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
  popularityScore: { type: Number, default: 0 },
});

export default mongoose.model("User", userSchema);
