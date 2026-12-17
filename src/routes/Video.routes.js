import { Router } from "express";
import { upload } from "../middlewares/Multer.middleware.js";
import { publishAVideo } from "../controllers/Video.controller.js";
import { verifyJWT } from "../middlewares/Auth.middleware.js";

const videoRouter = Router();

videoRouter.use(verifyJWT);

videoRouter.route("/publish").post(
  upload.fields([
    {
      name: "videoFile",
      maxCount: 1,
    },
    {
      name: "thumbnail",
      maxCount: 1,
    },
  ]),
  publishAVideo
);


export {videoRouter}