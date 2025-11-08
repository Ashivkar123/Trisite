import asyncHandler from "express-async-handler";
import Blog from "../models/Blog.js";
import cloudinary from "../config/cloudinary.js";

// @desc  Create a new blog
// @route POST /api/blogs
export const createBlog = asyncHandler(async (req, res) => {
  const { title, content, category } = req.body;
  let imageUrl = "";

  if (req.file) {
    const result = await cloudinary.uploader.upload(req.file.path);
    imageUrl = result.secure_url;
  }

  const blog = await Blog.create({
    title,
    content,
    category,
    imageUrl,
    author: req.user._id,
  });

  res.status(201).json(blog);
});

// @desc  Get all blogs
// @route GET /api/blogs
export const getBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find()
    .populate("author", "name email")
    .populate("category", "name");
  res.json(blogs);
});

// @desc  Get single blog
// @route GET /api/blogs/:id
export const getBlogById = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate(
    "author",
    "name email"
  );
  if (!blog) {
    res.status(404);
    throw new Error("Blog not found");
  }
  res.json(blog);
});

// @desc  Update blog
// @route PUT /api/blogs/:id
export const updateBlog = asyncHandler(async (req, res) => {
  const { title, content, category } = req.body;
  const blog = await Blog.findById(req.params.id);

  if (blog.author.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }

  if (blog) {
    blog.title = title || blog.title;
    blog.content = content || blog.content;
    blog.category = category || blog.category;

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      blog.imageUrl = result.secure_url;
    }

    const updatedBlog = await blog.save();
    res.json(updatedBlog);
  } else {
    res.status(404);
    throw new Error("Blog not found");
  }
});

// @desc  Delete blog
// @route DELETE /api/blogs/:id
export const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    res.status(404);
    throw new Error("Blog not found");
  }

  if (blog.author.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }

  await blog.deleteOne();
  res.json({ message: "Blog deleted successfully" });
});
