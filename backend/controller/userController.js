const asyncWrapper = require("../middleWare/asyncWrapper");
const UserModel = require("../model/UserModel");
const sendJwtToekn = require("../appUtills/jwtToken");
const cloudinary = require("cloudinary");
const ErrorHandler = require("../appUtills/error");
const userModel = require("../model/UserModel");
 
 

//>>>>>>>get all search user expect this user <<<<<<<<<
//@description     Get or Search all users
//@route           GET /api/user?search=
//@access          Public


exports.allSearchUser = asyncWrapper(async (req, res) => {
  // Get the search keyword from the query parameter, if present
  const keyword = req.query.search
    ? {
        $or: [
          { name: { $regex: req.query.search, $options: "i" } },
          { email: { $regex: req.query.search, $options: "i" } },
        ],
      }
    : {};

  // Find all matches excluding the currently logged-in user
  const users = await UserModel.find({
    ...keyword,
    _id: { $ne: req.user._id },
  });

  // Send the list of matching users in the response
  res.send(users);
});


// >>>>> Create User Api <<<<<<<<< 
//@description     Register new user
//@route           POST /api/user/
//@access          Public
exports.registerUser = asyncWrapper(async (req, res, next) => {
  const { name, email, password, pic } = req.body;
  
  // Validate required fields FIRST before anything else
  if (!name || !email || !password) {
    return next(new ErrorHandler("Please Enter all the Feilds", 400));
  }   

  const userExits = await UserModel.findOne({ email });
 
  if (userExits) {
    return next(new ErrorHandler("User already exists", 400));
  }

  // Handle cloudinary upload only if pic is provided
  let profilePic = "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg";
  
  if (pic) {
    try {
      const myCloud = await cloudinary.v2.uploader.upload(pic, {
        folder: "profile",
        width: 150,
        crop: "scale",
      });
      profilePic = myCloud.secure_url;
    } catch (uploadErr) {
      console.log("Cloudinary upload error:", uploadErr.message);
      return next(new ErrorHandler("Image upload failed, please try again", 500));
    }
  }

  const user = await UserModel.create({
    name,
    password,
    email,
    pic: profilePic,
  });


  if (user) {
    sendJwtToekn(user, 201, res);
  } else {
    console.log("error");
    return next(new ErrorHandler("Bad request", 400));
  }
});

// >>>>>> login user <<<<<<<<
//@description     Auth the user
//@route           POST /api/users/login
//@access          Public
exports.loginController = asyncWrapper(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ErrorHandler("Please Enter Email & Password", 400));
  }

  const user = await UserModel.findOne({ email }).select("+password"); //.select("+password") because in schema we set set select : false so password is'nt return to anyone so we add +password here for verfication of pass

  if (user) {
    const isPasswordCorrect = await user.comparePassword(password);

    if (isPasswordCorrect) {
      sendJwtToekn(user, 201, res);
    } else {
      return next(new ErrorHandler("Invalid email or password", 401));
    }
  } else {
    return next(new ErrorHandler("Invalid email or password", 401));
  }
});


exports.logoutUser = asyncWrapper(async (req , res) =>{
 
   const options = {
     expires: new Date(
       Date.now()
     ), 
     httpOnly: true,
   };

   res.status(200).cookie("token", null, options).json({
     success: true,
     message : "Loged out successfully"
   });


})



exports.loadUser = asyncWrapper (async( req , res) =>{


  const user = await  userModel.findById(req.user._id);

   res.send(user);
})

// >>>>>> Update User Profile <<<<<<<<
//@description     Update user profile (pic)
//@route           PUT /api/user/update
//@access          Protected
exports.updateProfile = asyncWrapper(async (req, res, next) => {
  const { pic } = req.body;

  if (!pic) {
    return next(new ErrorHandler("Please provide a picture", 400));
  }

  try {
    const myCloud = await cloudinary.v2.uploader.upload(pic, {
      folder: "profile",
      width: 150,
      crop: "scale",
    });

    const updatedUser = await UserModel.findByIdAndUpdate(
      req.user._id,
      { pic: myCloud.secure_url },
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedUser);
  } catch (error) {
    return next(new ErrorHandler(error.message, 500));
  }
});