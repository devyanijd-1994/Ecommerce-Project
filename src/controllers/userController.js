import User from "../models/User.js"
import jwt from "jsonwebtoken"

// Sign Up API

const signUp = async (req, res) => {
  try {
    const { username, email, password } = req.body

    // 1. Check if user already exists
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" })
    }

    const user = await User.create({
      username,
      email,
      password,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Login API

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check user exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 2. Compare password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 3. Generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    // 4. Send response
    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Update user role
const updateUserRole = async (req, res) => {
  const { userId } = req.params;
  const { role } = req.body;

  const validRoles = ["user", "admin"];
  if (!validRoles.includes(role)) return res.status(400).json({ success: false, message: "Invalid role" })


const user = await User.findByIdAndUpdate(userId, { role }, { new: true });
if (!user) return res.status(404).json({ success: false, message: "User not found" });
  res.json({ success: true, message: `Role updated to ${role}`, user });

}
export { signUp, loginUser, updateUserRole };