
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/user_model.js";
import Repository from "../models/repo_model.js";
import IssueSchema from "../models/issue_model.js";


export async function createRepo(req,res) {
     const { name, issues, content, description, visibility } = req.body;
     const owner = req.user.id;

  try {
    if (!name) {
      return res.status(400).json({ error: "Repository name is required!" });
    }
    
    const user = await User.findById(owner);

    if (!user) {
    return res.status(404).json({
    error: "Owner not found"
    });
    }

    const existingRepo =
  await Repository.findOne({
    owner,
    name
  });

  if (existingRepo) {
  return res.status(400).json({
    error: "Repository already exists"
  });
  }

    const newRepository = new Repository({
      name,
      description,
      visibility,
      owner,
      content,
      issues,
    });

    const result = await newRepository.save();

    user.repositories.push(result._id);
    await user.save();

    res.status(201).json({
      message: "Repository created!",
      repositoryID: result._id,
    });
  } catch (err) {
    console.error("Error during repository creation : ", err.message);
    res.status(500).send("Server error");
  }
}


//fetch repo by id
export async function fetchRepositoryById(req, res) {

  const { repoId } = req.params;

  try {

    // Validate repository id
    if (!mongoose.Types.ObjectId.isValid(repoId)) {
      return res.status(400).json({
        error: "Invalid Repository ID"
      });
    }

    // Find repository and fetch owner + issues
    const repository =
      await Repository.findById(repoId)
        .populate("owner")
        .populate("issues");

    // Repository not found
    if (!repository) {
      return res.status(404).json({
        error: "Repository not found"
      });
    }

    // Return repository
    return res.status(200).json({
      message: "Repository fetched successfully",
      repository
    });

  } catch (err) {

    console.error(
      "Error during fetching repository:",
      err.message
    );

    return res.status(500).json({
      error: "Server error"
    });
  }
}

// fetch repo with name 
export async function fetchRepositoryByName(req, res) {
  const { name } = req.params;

  try {

    const repository =
      await Repository.findOne({ name })
        .populate("owner")
        .populate("issues");

    if (!repository) {
      return res.status(404).json({
        error: "Repository not found"
      });
    }

    return res.status(200).json({
      repository
    });

  } catch (err) {

    console.error(
      "Error during fetching repository:",
      err.message
    );

    return res.status(500).json({
      error: "Server error"
    });
  }
}

//fetch User's repositories
export async function fetchRepositoriesForCurrentUser(req, res) {
  const { userId } = req.params;

  try {

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        error: "Invalid User ID"
      });
    }

    const repositories =
      await Repository.find({
        owner: userId
      }).populate(
        "owner",
        "username email"
      );

    if (repositories.length === 0) {
      return res.status(404).json({
        message: "No repositories found"
      });
    }

    return res.status(200).json({
      repositories
    });

  } catch (err) {

    console.error(
      "Error during fetching user repositories:",
      err.message
    );

    return res.status(500).json({
      error: "Server error"
    });

  }
}

// update repo by id
export async function updateRepositoryById(req, res) {
  const { repoId } = req.params;
  const { content, description } = req.body;

  try {
    if (!mongoose.Types.ObjectId.isValid(repoId)) {
      return res.status(400).json({
        error: "Invalid Repository ID"
      });
    }

    const repository =
      await Repository.findById(repoId);


    if (!repository) {
      return res.status(404).json({
        error: "Repository not found!"
      });
    }

    if (repository.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized"
    });
      }

    if (content) {
      repository.content.push(content);
    }

    if (description) {
      repository.description = description;
    }

    const updatedRepository =
      await repository.save();

    return res.status(200).json({
      message:
        "Repository updated successfully!",
      repository: updatedRepository,
    });

  } catch (err) {

    console.error(
      "Error updating repository:",
      err.message
    );

    return res.status(500).json({
      error: "Server error"
    });
  }
}

//toggle visibility of repo
export async function toggleVisibilityById(req, res) {
  const {repoId } = req.params;

  try {

    if (!mongoose.Types.ObjectId.isValid(repoId)) {
      return res.status(400).json({
        error: "Invalid Repository ID"
      });
    }

    const repository =
      await Repository.findById(repoId);

    if (!repository) {
      return res.status(404).json({
        error: "Repository not found!"
      });
    }

    if (repository.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized"
    });
        }

    repository.visibility =
      !repository.visibility;

    const updatedRepository =
      await repository.save();

    return res.status(200).json({
      message: `Repository is now ${
        updatedRepository.visibility
          ? "Public"
          : "Private"
      }`,
      repository: updatedRepository
    });

  } catch (err) {

    console.error(
      "Error during toggling visibility:",
      err.message
    );

    return res.status(500).json({
      error: "Server error"
    });

  }
}

//delete repo by id
export async function deleteRepositoryById(req, res) {
  const { repoId } = req.params;

  try {
    const repository = await Repository.findById(repoId);

    if (!repository) {
      return res.status(404).json({
        error: "Repository not found!"
      });
    }

    if (repository.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized"
      });
    }

    await User.findByIdAndUpdate(repository.owner, {
      $pull: { repositories: repoId },
    });

    await Repository.findByIdAndDelete(repoId);

    res.status(200).json({
      message: "Repository deleted successfully!"
    });

  } catch (err) {
    console.error(
      "Error during deleting repository : ",
      err.message
    );

    res.status(500).send("Server error");
  }
}

