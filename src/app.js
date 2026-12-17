import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"

const app=express()

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))

app.use(express("public"))
app.use(cookieParser())



// Import of routes

import { router } from "./routes/User.routes.js"
import { videoRouter } from "./routes/Video.routes.js"





// Declaration of routes

app.use("/api/v1/users",router)
app.use("/api/v1/videos",videoRouter)


export {app}