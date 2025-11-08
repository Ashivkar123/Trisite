import asyncHandler from "express-async-handler";
import ForumThread from "../models/ForumThread.js";
import ForumReply from "../models/ForumReply.js";

/** Create a new thread */
export const createThread = asyncHandler(async (req, res) => {
  const { title, content, category } = req.body;
  const thread = await ForumThread.create({
    title,
    content,
    category,
    author: req.user._id,
  });
  res.status(201).json(thread);
});

/** Get all threads */
export const getThreads = asyncHandler(async (req, res) => {
  const threads = await ForumThread.find()
    .populate("author", "name email")
    .populate("category", "name");

  res.json(threads);
});

/** Get single thread (with replies) */
export const getThreadById = asyncHandler(async (req, res) => {
  const thread = await ForumThread.findById(req.params.id).populate(
    "author",
    "name email"
  );
  if (!thread) {
    res.status(404);
    throw new Error("Thread not found");
  }
  const replies = await ForumReply.find({ thread: thread._id })
    .populate("author", "name email")
    .sort({ createdAt: 1 });
  res.json({ thread, replies });
});

/** Add a reply */
export const addReply = asyncHandler(async (req, res) => {
  const { content } = req.body;
  const reply = await ForumReply.create({
    thread: req.params.id,
    author: req.user._id,
    content,
  });
  res.status(201).json(reply);
});

/** Delete a thread */
export const deleteThread = asyncHandler(async (req, res) => {
  const thread = await ForumThread.findById(req.params.id);
  if (!thread) {
    res.status(404);
    throw new Error("Thread not found");
  }
  if (thread.author.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }
  await ForumReply.deleteMany({ thread: thread._id });
  await thread.deleteOne();
  res.json({ message: "Thread and replies deleted" });
});
