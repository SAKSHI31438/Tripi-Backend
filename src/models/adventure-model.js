import mongoose from "mongoose";

const adventureschema = new mongoose.Schema({
  location: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now(),
    // required: true,
  },
  description: {
    type: String,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserModel",
  },
});

export const AdventureModel = mongoose.model("AdventureModel", adventureschema);
