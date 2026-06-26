const express = require('express');
const issueController = require('../controllers/issueController');
const mainRouter = require('./main.router');

const issueRouter = express.Router();

issueRouter.post("/issue/create",issueController.createIssue);
issueRouter.put("/issue/update/:id",issueController.updateIssueByID);
issueRouter.delete("/issue/delete/:id",issueController.deleteIssueByID);
issueRouter.get("/issue/all",issueController.getAllIssue);
issueRouter.get("/issue/:id",issueController.geteIssueByID);



module.exports = issueRouter;
