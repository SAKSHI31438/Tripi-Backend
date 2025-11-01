import mongoose from "mongoose";

const profileschema = new mongoose.Schema({
  name: {
    type: String,
    // required: true,
  },
  email: {
    type: String,
  },
  phoneNumber: {
    type: Number,
  },
  location: {
    type: String,
    required: true,
  },
  professionalTitle: {
    type: String,
    required: true,
  },
  bio: {
    type: String,
    required: true,
    maxLength: 150,
  },
  address: {
    type: String,
    required: true,
    maxLength: 250,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserModel",
  },
});

export const ProfileModel = mongoose.model("ProfileModel", profileschema);
