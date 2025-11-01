import { ProfileModel } from "../models/profile-model.js";
import { UserModel } from "../models/user-model.js";

export const editUser = async (req, res) => {
  const {
    // name,
    // email,
    // phoneNumber,
    location,
    professionalTitle,
    bio,
    address,
  } = req.body;
  const { id } = req.params;

  const existingProfile = await ProfileModel.findOne({ user: id });
  //if exists -> return
  if (existingProfile) {
    const EditedProfile = await ProfileModel.findOneAndUpdate(
      { user: id },
      {
        // name,
        // email,
        // phoneNumber,
        location,
        professionalTitle,
        bio,
        address,
      },
      { new: true }
    );
    return res
      .status(200)
      .json({ message: "Profile updated successfully", data: EditedProfile });
  }
  const newProfile = await ProfileModel.create({
    // name,
    // email,
    // phoneNumber,
    location,
    professionalTitle,
    bio,
    address,
    user: id,
  });
  return res.status(201).json({
    message: "first time Edited successfully",
    data: newProfile,
  });
};

export const getUserById = async (req, res) => {
  const { id } = req.params;
  console.log(id);

  try {
    const user = await ProfileModel.findOne({ user: id }).populate(
      "user",
      "-password"
    );
    return res.json({
      data: user,
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    return res.status(500).json({ message: "Error fetching user" });
  }
};
