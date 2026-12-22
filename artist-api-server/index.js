const express = require("express");
const app = express();
const cors = require("cors");
const multer = require("multer");
const cookieParser = require("cookie-parser");
// const upload = multer({ dest: "uploads/" });
// const env = require("dotenv").config();

//===> DB connect
// const ConnectDataBase = require("./DB/dbConnect");
const ConnectDataBase = require("./DB/dataBaseConnect");

const {
  CustomAPIError,
  BadRequestError,
  NotFoundError,
} = require("./errors/errors");

app.use(express.json());
app.use(cookieParser("secretJWT"));

// middleWear
const authRouter = require("./router/authRoutes");
const artworkRouter = require("./router/artworkRouter");
const exhibitionRouter = require("./router/ExibitionRouter/exhibionRouter");
const userRouter = require("./router/userRouter/userRouter");
const inquiryRouter = require("./router/messageInqueryRouter");
// const errorHandlerMiddleWare = require("./errorHandler");
// const notFound = require("./notFound");
const errorHandlerMiddleWare = require("./middleware/ErrorHandler");

//

// app.use("/", authRouter);
app.use(cors());
app.use("/api/artist-web", authRouter);
app.use("/api/artist-web", artworkRouter);
app.use("/api/artist-web", exhibitionRouter);
app.use("/api/artist-web", userRouter);
app.use("/api/artist-web", inquiryRouter);
// app.use("/authentication", authRouter);

app.get("/", (req, res) => {
  res.json({ user });
});

// app.get("/test-not-found", (req, res) => {
//   console.log("i am here");

//   throw new NotFoundError("Artist not found");
// });

// app.get("/test-bad-request", (req, res) => {
//   throw new BadRequestError("Invalid artist information");
// });

// app.get("/test-normal-error", (req, res) => {
//   throw new Error("Something broke");
// });

//

// app.use(notFound);
app.use(errorHandlerMiddleWare);

//
const port = 8080;

const uri =
  "mongodb+srv://jessy:Freetest-01@cluster0.tlkf7hv.mongodb.net/artist-web?appName=Cluster0";

const start = async function () {
  try {
    console.log("db connection started");
    await ConnectDataBase(uri);
    console.log("db connected successful ");

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {}
};

start(port);
