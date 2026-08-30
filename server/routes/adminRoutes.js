const express = require("express");
const {
  getAllUsers,
  getUserById,
  updateUserRole,
} = require("../controllers/adminController");
const { protect, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/users", protect, isAdmin, getAllUsers);
router.get("/users/:id", protect, isAdmin, getUserById);
router.put("/users/:id/role", protect, isAdmin, updateUserRole);

module.exports = router;