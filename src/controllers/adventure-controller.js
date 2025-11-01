import { AdventureModel } from "../models/adventure-model.js";

export const addAdventure = async (req, res) => {
  const { date, location, description } = req.body;
  const { id } = req.params;

  try {
    // const existingProfile = await AdventureModel.findOne({ user: id });
    // if (existingProfile) {
    const newAdventure = await AdventureModel.create({
      date,
      location,
      description,
      user: id,
    });
    return res.json({
      message: "Adventure Added successfully",
      data: newAdventure,
    });
    // }
  } catch (error) {
    return res.status(500).json({
      message: "error adding adventure",
    });
  }
};

export const getAdventureById = async (req, res) => {
  const { id } = req.params;
  console.log(id);

  try {
    const user = await AdventureModel.find({ user: id }).populate(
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

export const deleteAdventure = async (req, res) => {
  const { id } = req.params;
  console.log(id);
  const { location, date, userId } = req.body;
  try {
    const deletedAdventure = await AdventureModel.findOneAndDelete({
      location,
      date,
      user: id,
    });

    return res.json({ message: "Deleted succesfully", data: deletedAdventure });
  } catch (error) {
    console.error("Error in deleting", error);
    return res.status(500).json({ message: "Error in deleting" });
  }
};
