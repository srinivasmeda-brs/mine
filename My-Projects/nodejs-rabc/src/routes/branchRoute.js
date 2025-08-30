const express = require("express");
const verifyToken = require("../middelware/authMiddelware");
const authrizeRoles = require("../middelware/authrole");
const Branch = require("../models/branchModel");
const Center = require("../models/centerModel");

const router = express.Router();

router.post(
  "/branch/create",
  //   verifyToken,
  //   authrizeRoles("admin", "manager"),
  async (req, res) => {
    try {
      const { name, location } = req.body;

      // Check if branch already exists
      const existingBranch = await Branch.findOne({ name });
      if (existingBranch) {
        return res.status(400).json({ message: "Branch already exists" });
      }

      // Create new branch
      const newBranch = new Branch({
        name,
        location,
      });

      await newBranch.save();
      res.status(201).json({
        message: "Branch created successfully",
        branch: newBranch,
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error creating branch", error: error.message });
    }
  }
);

router.post("/center/create", async (req, res) => {
  const { name, branch } = req.body;
  // Check if center already exists
  const existingCenter = await Center.findOne({ name, branch });
  if (existingCenter) {
    return res.status(400).json({ message: "Center already exists" });
  }
  // Create new center
  const newCenter = new Center({
    name,
    branch,
  });
  await newCenter.save();
  res.status(201).json({
    message: "Center created successfully",
    center: newCenter,
  });
  l;
});

module.exports = router;
