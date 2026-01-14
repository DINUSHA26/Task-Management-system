import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

// User Register
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "කරුණාකර සියලු විස්තර පුරවන්න" });
  }

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res
        .status(400)
        .json({ message: "මෙම Email එක දැනටමත් පාවිච්චි කර ඇත" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: "වැරදි දත්ත ඇතුළත් කර ඇත" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// User Login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Email එකෙන් User ව හොයාගන්නවා
    const user = await User.findOne({ email });

    // 2. User ඉන්නවා නම් සහ Password එක match වෙනවා නම්
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res
        .status(401)
        .json({ message: "ඊමේල් ලිපිනය හෝ මුරපදය වැරදියි" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// JWT Token generator
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

export { registerUser, loginUser };
