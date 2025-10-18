import express from "express";
import {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  linkFriend,
  unlinkFriend,
  getGraph, // ✅ match the export name exactly
} from "../controllers/userController.js";

const router = express.Router();

// CRUD routes
router.get("/", getAllUsers);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

// Relationships
router.post("/:id/link", linkFriend);
router.post("/:id/unlink", unlinkFriend);

// Graph route
router.get("/graph", getGraph); // ✅ use the correct function

export default router;
