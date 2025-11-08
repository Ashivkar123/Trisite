import express from "express";
import {
  createThread,
  getThreads,
  getThreadById,
  addReply,
  deleteThread,
} from "../controllers/forumController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public
router.get("/", getThreads);
router.get("/:id", getThreadById);

// Protected
router.post("/", protect, createThread);
router.post("/:id/replies", protect, addReply);
router.delete("/:id", protect, deleteThread);

export default router;
