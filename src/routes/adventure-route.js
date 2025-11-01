import express from "express";
import {
  addAdventure,
  deleteAdventure,
  getAdventureById,
} from "../controllers/adventure-controller.js";

const router = express.Router();

router.post("/addAdventure/:id", addAdventure);

router.get("/:id", getAdventureById);

router.delete("/delete/:id", deleteAdventure);

export default router;
