const mongoose = require("mongoose");
const User = require("../model/User");
const {
  CustomAPIError,
  NotFoundError,
  BadRequestError,
} = require("../errors/errors");

const getAllUser = async (req, res, next) => {
  try {
    const users = await User.find({});
    if (!users) throw new NotFoundError("not users yet");

    res.status(200).json({ message: "success", users });
  } catch (error) {
    next(error);
  }
};

const showMe = (req, res) => {
  // req.user
  console.log("show mw");
  res.send("show mw");
};

const singleUser = async (req, res, next) => {
  try {
    const { id: userId } = req.params;
    // can have a id check here

    const user = await User.find({ userId });

    if (!user) throw new NotFoundError("not user yet");

    res.status(200).json({ message: "single user ", user });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  const { id: userId } = req.params;

  if (!mongoose.isValidObjectId(userId)) {
    throw new NotFoundError("User does not exist");
  } // why 400

  try {
    const user = await User.findOneAndUpdate({ _id: userId }, req.body, {
      new: true,
      runValidator: true,
    });

    res.status(200).json({ message: "User has been updated", user });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

const userPicture = (req, res, next) => {
  try {
    const profile = req.file;

    res.status(200).json({
      message: "Picture uploaded successfully",
      // artworkId,
      filename: profile.filename,
    });
  } catch (error) {
    next(error);
  }

  // issue already solved sowing show me
};

const deleteUser = async (req, res) => {
  const { id: userId } = req.params;
  // can have a id check here

  const user = await User.findOne({ _id: userId });

  if (!user) throw new BadRequestError("Can't find the user");

  // user.remove();
  await user.deleteOne();

  res.status(200).json({ message: "user  deleted " });
};

module.exports = {
  showMe,
  getAllUser,
  userPicture,
  deleteUser,
  updateUser,
  singleUser,
};
