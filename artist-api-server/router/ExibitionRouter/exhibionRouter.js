const express = require("express");
const router = express.Router();

const {
  getAllExhibition,
  getSingleExhibition,
  createExhibition,
  deleteExhibition,
  updateExhibition,
} = require("../../controller/exhibition");

// first
router.route("/exhibition").post(createExhibition);
router.route("/exhibition").get(getAllExhibition);

router.route("/exhibition/:id").get(getSingleExhibition);
router.route("/exhibition/:id").patch(updateExhibition);
router.route("/exhibition/:id").delete(deleteExhibition);
// from exhibition artwork

// router.get("/exhibitions/:id/artworks", getExhibitionArtworks);

module.exports = router;
