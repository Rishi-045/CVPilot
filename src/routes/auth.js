const express = require("express");
const authRouter = express.Router();
const { registerUserController, loginUserController } = require("../controllers/auth");

/**
 * @route POST
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register", registerUserController);

/**
 * @route POST
 * @description Login using email and password
 * @access Public
 */
authRouter.post("/login",loginUserController);

module.exports = authRouter;
