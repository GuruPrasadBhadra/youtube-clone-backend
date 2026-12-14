//require('dotenv').config({path:"./env"})
import { app } from "./app.js";
import connectDB from "./db/index.js";
// import dotenv from "dotenv";
import dotenv from "dotenv/config";


// dotenv.config();

connectDB()
  .then(() => {
    try {
        app.on("error", (error=>{
            console.log('error is', error)
            throw error
        }))
      app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running at port ${process.env.PORT}`);
      });
    } catch (error) {}
  })
  .catch((error) => {
    console.log(`mongoose connection failed: ${process.env.PORT}`);
  });
