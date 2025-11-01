import express from "express";
import {
  getUser,
  loginUser,
  registerUser,
} from "../controllers/user-controller.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/allUsers", getUser);

export default router;
