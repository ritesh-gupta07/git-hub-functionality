const express = require('express');
const repoController = require('../controllers/repoController');
const mainRouter = require('./main.router');

const userRouter = express.Router();

userRouter.post("/repo/create",repoController.createRepository);
userRouter.get("/repo/all",repoController.getAllRepository);
userRouter.get("/repo/:id",repoController.fetchRepositoryById);
userRouter.get("/repo/name/:name",repoController.fetchRepositoryByName);
userRouter.get("/repo/user/:userId",repoController.fetchRepositoryForCurrentUser);
userRouter.put("/repo/update/:id",repoController.updateRepositoryById);
userRouter.delete("/repo/delete/:id",repoController.deleteRepositoryById);
userRouter.patch("/repo/toggle/:id",repoController.toggleVIsibilityById);



module.exports = userRouter;
