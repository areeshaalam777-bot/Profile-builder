const Profile = require("../models/Profile");
const Project = require("../models/Project");

// Create or update profile
const createProfile = async (req, res) => {
  const { username, bio, education, skills, socialLinks } = req.body;

  try {
    let profile = await Profile.findOne({ user: req.user.id });

    // SAFE DATA HANDLING
    const safeUsername = username?.trim().toLowerCase();
    const safeSkills = skills
      ? skills.split(",").map(s => s.trim())
      : [];

    const safeSocialLinks = {
      github: socialLinks?.github || "",
      linkedin: socialLinks?.linkedin || ""
    };

    // UPDATE PROFILE
    if (profile) {
      profile.username = safeUsername;
      profile.bio = bio;
      profile.education = education;
      profile.skills = safeSkills;
      profile.socialLinks = safeSocialLinks;

      await profile.save();
      return res.json(profile);
    }

    // CREATE PROFILE
    profile = await Profile.create({
      user: req.user.id,
      username: safeUsername,
      bio,
      education,
      skills: safeSkills,
      socialLinks: safeSocialLinks
    });

    res.status(201).json(profile);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get logged-in user profile
const getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.json(profile);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Public profile
const getPublicProfile = async (req, res) => {
  try {
    const username = req.params.username?.trim().toLowerCase();

    const profile = await Profile.findOne({ username });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    const projects = await Project.find({
      user: profile.user,
    });

    res.json({
      profile,
      projects,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProfile,
  getMyProfile,
  getPublicProfile,
};