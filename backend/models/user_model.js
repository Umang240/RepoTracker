import mongoose, { Schema } from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      unique: true,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    githubUsername: {
      type: String,
      default: "",
    },

    bio: {
      type: String,
      default: "",
    },

    repositories: [{
      type: Schema.Types.ObjectId,
      ref: "Repository",
    }],

    followedUsers: [{
      type: Schema.Types.ObjectId,
      ref: "User",
    }],

    starRepos: [{
      type: Schema.Types.ObjectId,
      ref: "Repository",
    }],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", userSchema);