import { asyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/FileUpload.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const registerUser = asyncHandler(async (req, res) => {
  const { userName, email, fullName, password } = req.body;

  const isEmpty = [userName, email, fullName, password].some(
    (field) => field?.trim() === ""
  );

  if (isEmpty) {
    throw new ApiError(400, "all field are required");
  }

  const exitedUser = User.findOne({
    $or: [{ userName }, { email }],
  });

  if (exitedUser) {
    throw new ApiError(409, "userName or email already exit");
  }

  const avtarLocalPath = req?.files?.avtar[0]?.path;
  const coverImageLocalPath = req?.files?.coverImage[0]?.path;

  if (!avtarLocalPath) {
    throw new ApiError(400, "avtar file is required");
  }

  const avtar = await uploadOnCloudinary(avtarLocalPath);
  const coverImage = await uploadOnCloudinary(coverImageLocalPath);

  if (!avtar) {
    throw new ApiError(400, "avtar file is required");
  }

  const user = await User.create({
    userName,
    email,
    fullName,
    password: password.toLowerCase(),
    avtar: avtar.url,
    coverImage: coverImage?.url || "",
  });

  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  if (!createdUser) {
    throw new ApiError(500, "something went wrong while registering the user");
  }

  return res
    .status(201)
    .json(new ApiResponse(200, createdUser, "user registered successfully"));
});

export { registerUser };
