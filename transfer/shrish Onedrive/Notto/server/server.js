import express from "express";
import cors from "cors"
import dotenv from "dotenv"
import "dotenv/config"
import connectDB from "./configs/db.js";
import authRoute from "./routers/authRoute.js"
import noteRoute from "./routers/noteRoute.js"
import userRoute from "./routers/userRoute.js"
dotenv.config();
const app = express();
const port = 5000;
await connectDB();
//Middle ware
app.use(express.json());
app.use(cors());
app.get('/',(req,res)=>{
    res.send(`Server is live!`);
})
// console.log("I am  here at server.js")
app.use("/api/auth",authRoute);
app.use("/api/note",noteRoute);
app.use("/api/user",userRoute);
app.listen(port,()=>{
    console.log(`Server is running at  http://localhost:${port}`)
})
