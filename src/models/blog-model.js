import mongoose from "mongoose";

const blogSchema = mongoose.Schema({
  image: {
    type: String,
  },
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
  },
  author: {
    type: String,
    required: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserModel",
    required: true,
  },
  date: {
    type: Date,
    default: Date.now(),
    // required: true,
  },
  email: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
});

export const blogModel = mongoose.model("blogModel", blogSchema);
