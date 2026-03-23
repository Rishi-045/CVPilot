const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

/**
 * @name registerUserController
 * @description Controller to handle user registration
 * @route POST /api/auth/register
 * @access Public
 */
async function registerUserController(req, res) {
  try {
    const { username, email, password } = req.body;
    // check if both are provided
    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide username, email and password" });
    }
    // check if user already exists
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    const token = await jwt.sign(
      {
        id: user._id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("token", token);

    res.status(201).json({
      message: "User Registered Successfully.",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: err.message });
  }
}

/**
 * @name loginUserController
 * @description Controller to handle Login
 * @route POST /api/auth/login
 * @access Public
 */

async function loginUserController(req, res) {
  try {
    const { email, password } = req.body;
    const isUserExist = await User.findOne({ email });
    if (!isUserExist) {
     return res.status(404).json({
        message: "Invaild Email or Password",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(password, isUserExist.password);
    if (!isPasswordCorrect) {
      return res.status(404).json({
        messgae: "Invalid Email or Password.",
      });
    }

    const token = await jwt.sign(
      {
        username: isUserExist.username,
        email: isUserExist.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("token", token);
    return  res.status(200).json({
      message: "User LoggedIn Successfully.",
      user: isUserExist,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal Server Error.",
      error: err.messgae,
    });
  }
}

module.exports = {
  registerUserController,
  loginUserController
};
