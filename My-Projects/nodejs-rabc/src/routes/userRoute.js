const express = require("express");
const verifyToken = require("../middelware/authMiddelware");
const authrizeRoles = require("../middelware/authrole");

const router = express.Router();

// only admin can access this route
router.get("/admin", verifyToken, authrizeRoles("admin"), (req, res) => {
  res.send("Admin Page");
});

//only Manager can access this route
router.get(
  "/manager",
  verifyToken,
  authrizeRoles("manager", "admin"),
  (req, res) => {
    res.send("Manager Page");
  }
);

//All can access this route
router.get(
  "/user",
  verifyToken,
  authrizeRoles("user", "manager", "admin"),
  (req, res) => {
    res.send("User Page");
  }
);

module.exports = router;
