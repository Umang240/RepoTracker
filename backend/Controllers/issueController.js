import mongoose from "mongoose";
import issue_model from "../models/issue_model.js";
import repo_model from "../models/repo_model.js";
import user_model from "../models/user_model.js";


export async function createIssue(req, res) {
  const { title, description } = req.body;
  const { repoId } = req.params;

  try {
    // Check repository exists
    const repository = await repo_model.findById(repoId);

    if (!repository) {
      return res.status(404).json({
        error: "Repository not found!"
      });
    }

    // Create issue
    const issue = new issue_model({
      title,
      description,
      repository: repoId,
    });

    await issue.save();

    // Add issue reference to repository
    repository.issues.push(issue._id);

    await repository.save();

    return res.status(201).json({
      message: "Issue created successfully!",
      issue
    });
  } catch (err) {
    console.error("Error during issue creation:", err.message);

    return res.status(500).json({
      error: "Server error"
    });
  }
}

//update issue by id
export async function updateIssueById(req, res) {
  const { id } = req.params;
  const { title, description, status } = req.body;

  try {

    const issue = await issue_model.findById(id);

    if (!issue) {
      return res.status(404).json({
        error: "Issue not found!"
      });
    }

    // Update only provided fields
    if (title) issue.title = title;

    if (description)
      issue.description = description;

    if (status)
      issue.status = status;

    await issue.save();

    return res.json({
      message: "Issue updated successfully!",
      issue
    });

  } catch (err) {

    console.error(
      "Error during issue updation:",
      err.message
    );

    return res.status(500).json({
      error: "Server error"
    });
  }
}

//delete issue by id
export async function deleteIssueById(req, res) {
  const { id } = req.params;

  try {

    const issue =
      await issue_model.findByIdAndDelete(id);

    if (!issue) {
      return res.status(404).json({
        error: "Issue not found!"
      });
    }

    // Remove issue reference from repository
    await repo_model.findByIdAndUpdate(
      issue.repository,
      {
        $pull: {
          issues: issue._id
        }
      }
    );

    return res.json({
      message: "Issue deleted successfully!"
    });

  } catch (err) {

    console.error(
      "Error during issue deletion:",
      err.message
    );

    return res.status(500).json({
      error: "Server error"
    });
  }
}

// get all issues
export async function getAllIssues(req, res) {
  const { id } = req.params;

  try {

    const issues = await issue_model.find({
      repository: id
    });

    if (issues.length === 0) {
      return res.status(404).json({
        error:
          "No issues found for this repository!"
      });
    }

    return res.status(200).json({
      message: "Issues fetched successfully!",
      issues
    });

  } catch (err) {

    console.error(
      "Error during issue fetching:",
      err.message
    );

    return res.status(500).json({
      error: "Server error"
    });

  }
}

//get issue by id
export async function getIssueById(req, res) {
  const { id } = req.params;

  try {
    const issue = await issue_model.findById(id);

    if (!issue) {
      return res.status(404).json({
        error: "Issue not found!"
      });
    }

    res.json(issue);

  } catch (err) {
    console.error(
      "Error during issue updation : ",
      err.message
    );

    res.status(500).send("Server error");
  }
}