import express from "express";
import {
  addBlog,
  AllBlogs,
  deleteBlog,
  getBlogById,
  updateBlog,
  userBlogs,
} from "../controllers/blog-controller.js";
import multer from "multer";
const upload = multer({ dest: "uploads" });

const router = express.Router();

router.post("/addBlog", upload.single("image"), addBlog);

router.get("/AllBlogs", AllBlogs);

router.get("/user-blogs/:id", userBlogs);

router.get("/:id", getBlogById);

router.delete("/deleteBlog/:id", deleteBlog);

router.put("/updateBlog/:id", upload.single("image"), updateBlog);

export default router;
