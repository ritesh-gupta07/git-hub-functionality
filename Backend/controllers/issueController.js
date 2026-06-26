const mongoose = require("mongoose");
const Repository = require("../models/repoModel");
const User = require("../models/userModel");
const Issue = require("../models/issueModel");

async function createIssue (req, res)  {
    const {title,description} = req.body;
    const {id} = req.params;

  try { const issue = new Issue({
        title,
        description,
        repository: id,
    });

    await issue.save();

    res.status(201).json(issue);}
    catch (err) {
    console.error("Error during issue creation: ", err.message);
    res.status(500).send("server error!");
  }
};

async function updateIssueByID (req, res) {
  const {id} = req.params;
  try{
    const issue = await Issue.findById(id);

    const {title,description, status} = req.body;
    if(!issue){
        return res.status(404).json({error:"Issue not found"});
    }

    issue.title = title;
    issue.description = description;
    issue.status = status;

    await issue.save();
    res.json(issue);
  }
  catch (err) {
    console.error("Error during updation of issue: ", err.message);
    res.status(500).send("server error!");
  }
};
async function deleteIssueByID  (req, res)  {
const {id} = req.params;
try{
    const issue = Issue.findByIdAndDelete(id);
    if(!issue){
        return res.status(404).json({error:"Issue not found"});
    }
    res.json({message:"Issue deleted"});
} 
 catch (err) {
    console.error("Error during updation of issue: ", err.message);
    res.status(500).send("server error!");
  }
};
async function getAllIssue (req, res) {
const {id} = req.params;
try{
    const issues = Issue.find({repository:id});
    res.status(200).json(issues);

    if(!issue){
        return res.status(404).json({error:"Issues not found"});
    }
}
 catch (err) {
    console.error("Error during fetching of issue: ", err.message);
    res.status(500).send("server error!");
  }
};
async function geteIssueByID  (req, res) {
    const {id} =req.params;
    try{
        const issue = await Issue.findById(id);
         if(!issue){
        return res.status(404).json({error:"Issues not found"});
    }
    res.json(issue);
    }
    catch (err) {
    console.error("Error during fetching of issue: ", err.message);
    res.status(500).send("server error!");
  }
};

module.exports = {
  createIssue,
  updateIssueByID,
  deleteIssueByID,
  getAllIssue,
  geteIssueByID,
};
