import express from "express"
import connectDB from "./configs/db.js";

const app = express();
const PORT = 5000;
await connectDB();
app.use(express.json());
app.get("/",(req,res)=>{
    res.send("Server is running!");
})
app.listen(PORT,()=>{
     console.log(`Server Live at  http://localhost:5000`);
})