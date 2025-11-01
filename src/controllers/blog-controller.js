import cloudinary from "../config/cloudinary.js";
import { blogModel } from "../models/blog-model.js";
import fs from "fs/promises";

export const addBlog = async (req, res) => {
  const { title, category, author, createdBy, date, email, content } = req.body;
  const image = req.file ? req.file.path : null;
  console.log(req.file);
  // console.log(req.body);

  const existingBlog = await blogModel.findOne({ title });
  //if exists -> return
  if (existingBlog) {
    return res.status(400).json({ message: "Blog already exists" });
  }

  const imgUrl = await cloudinary.uploader.upload(image, {
    folder: "blogImages",
    use_filename: true,
  });

  await fs.unlink(image);

  console.log(imgUrl);
  const newBlog = await blogModel.create({
    image: imgUrl.secure_url,
    title,
    category,
    author,
    createdBy,
    date,
    email,
    content,
  });
  return res.json({
    message: "Blog Added successfully",
    // data: newBlog,
  });
};

export const AllBlogs = async (req, res) => {
  try {
    const blogs = await blogModel.find();
    if (blogs.length === 0) {
      return res.json({
        msg: "no blogs found",
      });
    }
    return res.json({
      data: blogs,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      msg: "error",
    });
  }
};

export const deleteBlog = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "Blog id is required" });
  }
  try {
    const deletedBlog = await blogModel.findByIdAndDelete(id);
    if (!deletedBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    return res.json({ message: "Blog deleted", data: deletedBlog });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: " Error" });
  }
};

export const updateBlog = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "Blog id is required" });
  }
  const { title, category, author, date, content } = req.body;
  // console.log(req.file);

  const image = req.file ? req.file.path : null;
  console.log(req.file);

  const imgUrl = await cloudinary.uploader.upload(image, {
    folder: "blogImages",
    use_filename: true,
  });

  await fs.unlink(image);

  console.log(imgUrl);

  try {
    const updatedBlog = await blogModel.findByIdAndUpdate(id, {
      image: imgUrl.secure_url,
      title,
      category,
      author,
      date,
      content,
    });
    if (!updatedBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    return res.json({ message: "Blog Updated", data: updatedBlog });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: " Error" });
  }
};

export const getBlogById = async (req, res) => {
  const { id } = req.params;
  try {
    if (!id) {
      return res.status(400).json({ message: "Blog id is required" });
    }
    const blog = await blogModel.findById(id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    return res.json({ data: blog });
  } catch (error) {
    console.log(error);
  }
};

export const userBlogs = async (req, res) => {
  const { id } = req.params;
  console.log(req.params);

  try {
    const blogs = await blogModel.find({ createdBy: id });
    console.log(blogs);

    if (blogs.length === 0) {
      return res.json({
        msg: "no blogs found",
      });
    }
    return res.json({
      data: blogs,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      msg: "error",
    });
  }
};
