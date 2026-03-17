const asyncWrapper  = require("../middleWare/asyncWrapper");
const jwt = require("jsonwebtoken");
const ErrorHandler  = require("../appUtills/error");
const userModel = require("../model/UserModel");


exports.authentication = asyncWrapper(async (req, res, next) => {
  let token;

  if (req.cookies.token) {
    token = req.cookies.token;
  } else if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(new ErrorHandler("Please Login to access this resource", 401));
  }

  const decodeToken = jwt.verify(token, process.env.JWT_SECRET);

  // get user data
  req.user = await userModel.findById(decodeToken.id);

  if (!req.user) {
    return next(new ErrorHandler("User not found or session expired", 401));
  }

  next();
   
});
