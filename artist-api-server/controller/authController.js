const User = require("../model/User");

// imports
const {
  createJWT,
  isTokenValid,
  attachCookiesToResponse,
} = require("../utils/jwt");
const {
  CustomAPIError,
  NotFoundError,
  BadRequestError,
} = require("../errors/errors");

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      // return res.status(400).json("please fill the missing field");
    }

    // the password goes here

    // check if email exist

    const user = await User.create({
      name,
      email,
      password,
    });

    // create userToken

    const tokenUser = await {
      name: user.name,
      userId: user._id,
      password: user.password,
    };

    // jwt

    // const token = createJWT({ payload: tokenUser }); // goes inside attach cookies
    // const token = jwt.sign(tokenUser, "jwtSecret", { expiresIn: "1d" });

    // attached cookies to the response

    attachCookiesToResponse({ res, user: tokenUser });

    res.status(201).json({ user: tokenUser });
  } catch (error) {
    console.log(error);
  }
};

// login

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res
        .status(400)
        .json({ msg: "Please provide a valid credentials" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "Credentials invalid" });
    }

    if (!password) {
      return res.status(400).json({ msg: "Credentials invalid" });
    }

    // compare password

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(400).json({ msg: "Credentials invalid" });
    }

    // if (password !== user.password) {
    //   return res.status(400).json({ msg: "Credentials invalid" });
    // }

    const tokenUser = { name: user.name, userId: user._id }; // need to add role

    attachCookiesToResponse({ res, user: tokenUser });

    res.status(200).json({ msg: "loggedIn", user: tokenUser }); //why only id sent back
  } catch (error) {
    console.log(error, "login");
  }
};

// verify Email

const logout = (req, res) => {
  res.cookie("token", "logout", {
    httpOnly: true,
    // expires: new Date(Date.now() + 5 * 1000),
    expires: new Date(Date.now()),
  });
  res.status(200).json({ msg: "user logged out " });
};

module.exports = { register, login, logout };

// cleanup use throw error
//email
//find req.user
//add safety rule in model
