const express = require("express");
const router = express.Router();
const { auth, adminOnly } = require("../middleware/auth");
const {
  createCommunity,
  getCommunities,
  createAnnouncement,
  getAnnouncements
} = require("../controllers/communityController");

// Community routes
router.post("/", auth, adminOnly, createCommunity);
router.get("/", auth, getCommunities);

// Announcement routes
router.post("/announcement", auth, adminOnly, createAnnouncement);
router.get("/:communityId/announcements", auth, getAnnouncements);

module.exports = router;
