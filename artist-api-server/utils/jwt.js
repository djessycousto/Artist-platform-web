const jwt = require("jsonwebtoken");

// create JWT

const createJWT = ({ payload }) => {
  //why an object
  const token = jwt.sign(payload, "secretJWT", { expiresIn: "1d" });
  return token;
};

// Token verification

const isTokenValid = ({ token }) => {
  jwt.verify(token, "secretJWT", { expiresIn: "1d" });
};

// attache cookies to response

const attachCookiesToResponse = ({ res, user }) => {
  const token = createJWT({ payload: user });
  console.log(user, "from attach cokie");

  // time for expiration
  const oneDay = 1000 * 60 * 60 * 24;
  res.cookie("token", token, {
    httpOnly: true,
    expires: new Date(Date.now() + oneDay),
    // condition
    secure: process.env.NODE_ENV === "production",
    signed: true,
  });
};

module.exports = { createJWT, isTokenValid, attachCookiesToResponse };
