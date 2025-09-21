import User from "../models/User.js";

export const giveUserInfo = async(req,res)=>{
    try {
        const {email} = req.body;
        const user = await User.findOne({email});
        const {uname,profilePic} = user;
        const userData = {uname:uname,email:email,profilePic:profilePic}
        return res.status(201).json({userData});
    } catch (error) {
        console.error(error)
        return res.status(500).json({msg:'Internal Server error'})
    }

}