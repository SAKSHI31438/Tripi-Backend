import express from "express";
import { editUser, getUserById } from "../controllers/profile-controller.js";

const router = express.Router();

router.post("/editUser/:id", editUser);

router.get("/:id", getUserById);

export default router;
