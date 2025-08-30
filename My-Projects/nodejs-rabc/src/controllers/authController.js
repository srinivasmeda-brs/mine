const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  const { username, password, role } = req.body;
  const bcryptPassword = await bcrypt.hash(password, 10);
  const newUser = new User({ username, password: bcryptPassword, role });
  await newUser.save();
  res.status(201).json({});
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // 1. Check if user exists
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // 2. Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // 3. Ensure secret is defined
    const secretKey = process.env.MONGO_URI;
    if (!secretKey) {
      return res.status(500).json({ message: "JWT secret is not configured" });
    }

    // 4. Generate JWT token
    const token = jwt.sign(
      { userId: user._id, username: user.username, role: user.role },
      secretKey,
      { expiresIn: "1h" }
    );

    // 5. Respond with token
    res.status(200).json({ token });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  register,
  login,
};
