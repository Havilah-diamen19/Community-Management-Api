const Community = require("../models/Community");
const Announcement = require("../models/Announcement");

// Create community (Admin only)
exports.createCommunity = async (req, res) => {
  try {
    const { name, description } = req.body;
    const community = new Community({ name, description, createdBy: req.user._id });
    await community.save();
    res.status(201).json(community);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all communities
exports.getCommunities = async (req, res) => {
  try {
    const communities = await Community.find().populate("members", "name email");
    res.json(communities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create announcement (Admin only)
exports.createAnnouncement = async (req, res) => {
  try {
    const { title, content, communityId } = req.body;
    const announcement = new Announcement({
      title,
      content,
      community: communityId,
      createdBy: req.user._id
    });
    await announcement.save();
    res.status(201).json(announcement);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get announcements for a community
exports.getAnnouncements = async (req, res) => {
  try {
    const { communityId } = req.params;
    const announcements = await Announcement.find({ community: communityId });
    res.json(announcements);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
