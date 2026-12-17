const express = require("express");
const router = express.Router();
const upload = require("../../middleware/Multer_Midelware");

// controller
const {
  showMe,
  getAllUser,
  userPicture,
  deleteUser,
  updateUser,
  singleUser,
} = require("../../controller/user");

router.route("/user").get(getAllUser);
router.route("/user").post(getAllUser);
router.route("/user/profile").post(upload.single("profile"), userPicture); // watch out

// with id
// router.route("/user/:showUser").get(showMe);
router.route("/user/:id").get(singleUser);
router.route("/user/:id").patch(updateUser);
router.route("/user/:id").delete(deleteUser);

module.exports = router;
