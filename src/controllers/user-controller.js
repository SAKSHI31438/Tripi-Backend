import { UserModel } from "../models/user-model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const JWTS = process.env.JWT_SECRET;

// user signup controller
export const registerUser = async (req, res) => {
  const { name, email, phoneNumber, password } = req.body;

  const existingUser = await UserModel.findOne({ email });
  //if exists -> return
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }
  //hash password
  const hashedpassword = await bcrypt.hash(password, 10);

  //   console.log(name, email, phoneNumber, password, hashedpassword);

  //create user
  const newUser = await UserModel.create({
    name,
    email,
    phoneNumber,
    password: hashedpassword,
  });
  return res.json({
    message: "User signed up successfully",
    data: newUser,
  });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const existingUser = await UserModel.findOne({ email });
  if (!existingUser) {
    return res.status(403).json({
      message: "User does not exists! Sign Up",
    });
  }

  //compare password
  const match = await bcrypt.compare(password, existingUser.password);
  if (!match) {
    return res.status(403).json({
      message: "Invalid credentials",
    });
  }
  const id = existingUser._id;
  const token = jwt.sign({ id }, JWTS);
  return res.json({
    message: "Login succesfully",
    data: existingUser,
    token,
  });
};

export const getUser = async (req, res) => {
  try {
    const users = await UserModel.find();
    if (users.length === 0) {
      return res.json({
        msg: "no user found",
      });
    }
    return res.json({
      data: users,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      msg: "error",
    });
  }
};
