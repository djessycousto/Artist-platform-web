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
const getAllExhibition = async (req, res) => {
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

const getSingleExhibition = (req, res) => {};

module.exports = {
  getAllExhibition,
  getSingleExhibition,
  createExhibition,
};
