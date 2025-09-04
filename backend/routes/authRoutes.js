import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public Routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected Route (Example: Dashboard)
router.get("/dashboard", protect, (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "User not found" });
  }
  res.json({ message: `Welcome ${req.user.name}` });
});

export default router;
