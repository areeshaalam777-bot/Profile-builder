const express = require("express");
const router = express.Router();

const {
  createProfile,
  getMyProfile,
  getPublicProfile,
} = require("../controllers/profileController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createProfile);
router.get("/me", protect, getMyProfile);

router.get("/:username", getPublicProfile);
module.exports = router;