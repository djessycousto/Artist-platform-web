const mongoose = require("mongoose");
const Exhibition = require("../model/Exibition");

const {
  CustomAPIError,
  NotFoundError,
  BadRequestError,
} = require("../errors/errors");

const createExhibition = async (req, res, next) => {
  try {
    const exhibition = await Exhibition.create(req.body);
    res.status(201).json({ exhibition });
  } catch (error) {
    next(error);
  }
};

// first part just get only the manager allowed to book an exhibition
const getAllExhibition = async (req, res, next) => {
  try {
    const isExhibition = await Exhibition.countDocuments();

    if (isExhibition < 0) {
      res.status(200).json({
        message:
          "No exhibition programmed yet. stay tuned, we will keep you posted ",
      });
    }

    const exhibitions = await Exhibition.find({});
    res.status(200).json({ exhibitions });
  } catch (error) {
    console.log(error);
  }
};

const getSingleExhibition = async (req, res, next) => {
  try {
    const { id } = req.params;

    const exhibition = await Exhibition.findOne({ _id: id });

    if (!exhibition) {
      throw new BadRequestError("No such exhibition exist");
    }

    res.status(200).json({ exhibition });
  } catch (error) {
    next(error);
  }
};

const updateExhibition = async (req, res, next) => {
  const { id: exhibitionId } = req.params;
  if (!mongoose.isValidObjectId(exhibitionId)) {
    throw new BadRequestError(
      "Sorry, this request can't be reach, please try again later",
    );
  }
  try {
    const exhibition = await Exhibition.findOneAndUpdate(
      { _id: exhibitionId },
      req.body,
      {
        new: true, //
        runValidators: true, // depracate returnDocument : after
      },
    );

    res.status(200).json({ exhibition });
  } catch (error) {}
};

const deleteExhibition = async (res, req, next) => {
  const { id: exhibitionId } = req.params;
  console.log(exhibitionId, "exibition ");

  try {
    const exhibition = await Exhibition.findOne({ _id: exhibitionId });
    console.log(exhibition);

    await exhibition.deleteOne();
    res.status(200).json({ Message: "Exhibition deleted" });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

module.exports = {
  getAllExhibition,
  getSingleExhibition,
  createExhibition,
  deleteExhibition,
  updateExhibition,
};
