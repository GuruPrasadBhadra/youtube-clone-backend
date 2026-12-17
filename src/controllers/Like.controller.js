import { asyncHandler } from "../utils/AsyncHandler";
import { Like } from "../models/like.model";
import { ApiError } from "../utils/ApiError";
import { ApiResponse } from "../utils/ApiResponse";



const togglevideoLike=asyncHandler(asyncHandler((req,res)=>{

    //get video id
    // check id is there or not
    // check that video valid in mongodb database
    //check video exit in data base
    //get logdin user
    // check user is loged in
    //check usr is already liked
    // create user liked
    const videoId=req.params

    //

}))