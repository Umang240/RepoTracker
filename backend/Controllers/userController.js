import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user_model.js";

export const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validate input
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check existing user
    const existingUser = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(
      password,
      salt
    );

    // Create user
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      repositories: [],
      followedUsers: [],
      starRepos: [],
    });


    return res.status(201).json({
      message: "Signup successful, Please login with you email.",
      userId: user._id,
    });

  } catch (err) {

    console.error(
      "Signup Error:",
      err.message
    );

    return res.status(500).json({
      message: "Server Error",
    });

  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "1h",
      }
    );

    // Store JWT in cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });

  } catch (err) {
    console.error("Login Error:", err.message);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};


// get all user profiles
export const getAllUsers = async (req, res) => {
  try {

    const users = await User.find({})
      .select("-password");

    res.status(200).json(users);

  } catch (err) {

    console.error(
      "Error fetching users:",
      err.message
    );

    res.status(500).json({
      message: "Server Error"
    });
  }
};

// Get specific user profile
export const getUserProfile = async (req, res) => {

  const userId = req.params.id;

  try {

    const user = await User.findById(userId)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json(user);

  } catch (err) {

    console.error(
      "Error fetching profile:",
      err.message
    );

    return res.status(500).json({
      message: "Server Error"
    });
  }
};

export const updateUserProfile = async (req, res) => {

  const userId = req.params.id;
  const { email, password } = req.body;

  try {

    const updateFields = {};

    // Update email if provided
    if (email) {
      updateFields.email = email;
    }

    // Update password if provided
    if (password) {

      const salt = await bcrypt.genSalt(10);

      const hashedPassword =
        await bcrypt.hash(password, salt);

      updateFields.password =
        hashedPassword;
    }

    const updatedUser =
      await User.findByIdAndUpdate(
        userId,
        { $set: updateFields },
        {
          new: true,
          runValidators: true,
        }
      ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser,
    });

  } catch (err) {

    console.error(
      "Update Error:",
      err.message
    );

    return res.status(500).json({
      message: "Server Error",
    });

  }
};

export const deleteUserProfile = async (req, res) => {

  const userId = req.params.id;

  try {

    const deletedUser =
      await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json({
      message: "User profile deleted successfully"
    });

  } catch (err) {

    console.error(
      "Delete Error:",
      err.message
    );

    return res.status(500).json({
      message: "Server Error"
    });

  }
};

//logout user
export const logout = (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    return res.status(200).json({
      message: "Logged out successfully",
    });

  } catch (err) {
    console.error("Logout Error:", err.message);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};


// Return the logged-in user's profile
export async function getCurrentUser(req, res) {

    try {

        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        return res.status(200).json({
            user,
        });

    } catch (err) {

        console.error(
            "Error fetching current user:",
            err.message
        );

        return res.status(500).json({
            message: "Server Error",
        });

    }

}
