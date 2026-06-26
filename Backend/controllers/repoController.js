const mongoose = require("mongoose");
const Repository = require("../models/repoModel");
const User = require("../models/userModel");
const Issue = require("../models/issueModel");

async function createRepository(req, res) {
  const { owner, name, issues, content, description, visibility } = req.body;
  try {
    if (!name) {
      return res.status(400).json({ error: "Repository name is required!" });
    }

    if (!mongoose.Types.ObjectId.isValid(owner)) {
      return res.status(400).json({ error: "Invalid user Id" });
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

    res.status(201).json({
      message: "Repository created",
      repositoryID: result._id,
    });
  } catch (err) {
    console.error("Error during login: ", err.message);
    res.status(500).send("server error!");
  }
}
async function getAllRepository(req, res) {
  try {
    const repositories = await Repository.find({});

    res.json(repositories);
  } catch (err) {
    console.error("Error during login: ", err.message);
    res.status(500).send("server error!");
  }
}
async function fetchRepositoryById(req, res) {
  const { id } = req.params;
  try {
    const repository = await Repository.find({ _id: id })
      .populate("owner")
      .populate("issues");

    res.json(repository);
  } catch (err) {
    console.error("Error during login: ", err.message);
    res.status(500).send("server error!");
  }
}
async function fetchRepositoryByName(req, res) {
  const { name } = req.params;
  try {
    const repository = await Repository.find({ name: name })
      .populate("owner")
      .populate("issues");

    res.json(repository);
  } catch (err) {
    console.error("Error during login: ", err.message);
    res.status(500).send("server error!");
  }
}
async function fetchRepositoryForCurrentUser(req, res) {
  const userId = req.params.userId;
  try {
    const repositories = await Repository.find({ owner: userId });

    if (!repositories || repositories.length == 0) {
      return res.status(404).json({ error: "User Repository not found" });
    }
    res.json({ message: "Repositories found!", repositories });
  } catch (err) {
    console.error("Error during fetching user repo: ", err.message);
    res.status(500).send("server error!");
  }
}
async function toggleVIsibilityById(req, res) {
  const { id } = req.params;
  const { content, description } = req.body;

  try {
    const repository = await Repository.findById(id);
    if (!repository) {
      return res.status(404).json({ error: "Repositories not found" });
    }

    repository.visibility = !repository.visibility;

    const updatedRepository = await repository.save();
    res.json({
      message: "Repository visibility toggled successfully!",
      repository: updatedRepository,
    });
  } catch (err) {
    console.error("Error during updating user repo: ", err.message);
    res.status(500).send("server error!");
  }
}

async function updateRepositoryById(req, res) {
  const { id } = req.params;
  const { content, description } = req.body;

  try {
    const repository = await Repository.findById(id);
    if (!repository) {
      return res.status(404).json({ error: "Repositories not found" });
    }
    repository.content.push(content);
    repository.description = description;

    const updatedRepository = await repository.save();
    res.json({
      message: "Repository updated successfully!",
      repository: updatedRepository,
    });
  } catch (err) {
    console.error("Error during updating user repo: ", err.message);
    res.status(500).send("server error!");
  }
}
async function deleteRepositoryById(req, res) {
  const { id } = req.params;
  try {
    const repository = await Repository.findOneAndDelete(id);
    if (!repository) {
      return res.status(404).json({ error: "Repositories not found" });
    }
    res.json({ message: "The repository has been deleted" });
  } catch (err) {
    console.error("Error during updating user repo: ", err.message);
    res.status(500).send("server error!");
  }
}

module.exports = {
  createRepository,
  getAllRepository,
  fetchRepositoryById,
  fetchRepositoryByName,
  fetchRepositoryForCurrentUser,
  toggleVIsibilityById,
  updateRepositoryById,
  deleteRepositoryById,
};
