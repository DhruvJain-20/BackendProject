import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiError} from "../utils/ApiError.js"
import {User} from "../models/user.model.js"
import { uploadOnCloudinary } from "../utils/cloudinary.js"
import { ApiResponse } from "../utils/ApiResponse.js"

const registerUser = asyncHandler(async (req,res)=>{
    //get user details from frontend
    //validation - not empty
    //check if user already exist : username,email
    //check for images,avatar
    //upload them to cloudinary, avatar
    //create user object - create entry in db
    //remove passwrod and refresh token field from response
    //check for user creation
    //return response
    const {username,email,fullName,password} = req.body
    console.log(email)
    if([username,email,fullName,password].some((field)=>field?.trim()===""))
    {
        throw new ApiError(400,"All fields are required")
    }
    const existedUser = await User.findOne({
        $or : [{username},{email}]
    })
    if(existedUser)
    {
        throw new ApiError(409,"User already exists")
    }
    const avatarLocalePath = req.files?.avatar?.[0]?.path
    const coverImageLocalePath = req.files?.coverImage?.[0]?.path
    if(!avatarLocalePath)
    {
        throw new ApiError(400,"Avatar file is required")
    }
    const avatar = await uploadOnCloudinary(avatarLocalePath)
    const coverImage = await uploadOnCloudinary(coverImageLocalePath)
    if(!avatar)
    {
        throw new ApiError(400,"Avatar file is required")
    }
    const user = await User.create({
        fullName,
        avatar : avatar.url,
        coverImage : coverImage?.url || "",
        email,
        password,
        username : username.toLowerCase()
    })
    const createdUser = await User.findById(user._id).select("-password -refreshToken")
    if(!createdUser)
    {
        throw new ApiError(500,"Something went wrong while registering user")
    }
    return res.status(201).json(
        new ApiResponse(200,createdUser,"User registered successfully")
    )
})

export {registerUser}
