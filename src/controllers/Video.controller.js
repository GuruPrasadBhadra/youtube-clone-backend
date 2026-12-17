import mongoose, { isValidObjectId } from "mongoose";
import { asyncHandler } from "../utils/AsyncHandler.js";
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { Video } from "../models/video.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { uploadOnCloudinary } from "../utils/FileUpload.js";


const publishAVideo = asyncHandler(async (req, res) => {
  //get data from frontend
  //check data is valid
  // check thumnail
  //upload in cloudinary
  //get video form multer
  //chek video upload in local
  // upload on cloudinary
  // check uploaded in cloudinary
  // check for video publish
  // return res

  const { title, description } = req.body;

  const isEmpty = [title, description].some((field) => field.trim() === "");
  if (isEmpty) {
    throw new ApiError(401, "all field are required");
  }

  const videoLocalPath = req.files?.videoFile[0].path;
  const thumbnailLocalPath = req.files?.thumbnail[0].path;

  console.log("videoLocalPath is", req.files)

  if (!videoLocalPath) {
    throw new ApiError(401, "video is required");
  }

  if (!thumbnailLocalPath) {
    throw new ApiError(401, "video is required");
  }

  const user = await User.findById(req?.user?._id);
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const videoFile = await uploadOnCloudinary(videoLocalPath);
  const thumbnail = await uploadOnCloudinary(thumbnailLocalPath);

  console.log("videoFile", videoFile)

  if (!videoFile) {
    throw new ApiError(401, "video has required");
  }
  if (!thumbnail) {
    throw new ApiError(401, "thumbnail is reqired");
  }

  const uploadedVideo = await Video.create({
    title,
    description,
    thumbnail: thumbnail.url,
    videoFile: videoFile.url,
    owner: user._id,
    duration:videoFile.duration
  });

  if (!uploadedVideo) {
    throw new ApiError(500, "something went wrong while publishing video");
  }

  return res
    .status(201)
    .json(new ApiResponse(200, uploadedVideo, "video published successfully"));

  // TODO: get video, upload to cloudinary, create video
});

export { publishAVideo };
