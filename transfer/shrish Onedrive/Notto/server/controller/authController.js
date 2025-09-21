import User from "../models/User.js";
import bcrypt,{hash} from "bcrypt";
import jwt from "jsonwebtoken";
// console.log("i am here at authCOntroller.js")
export const signUp = async (req,res)=>{
    try {
        const {uname,email,password} = req.body;
    if(!uname||!email||!password){
        return res.status(400).json({msg:"All fields are required"});
    }
    const existing = await User.findOne({$or:[{uname},{email}]});
    if(existing){
        return res.status(400).json({msg:"User already exists"});
    }
    const hash = await bcrypt.hash(password,10);
    const id = Date.now();
    const user = new User({_id:id,uname,email,password:hash});
    await user.save();
    const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{
        expiresIn:"1d"
    });
    res.status(201).json({
        msg:"User created Successfully",token,uname:user.uname
    });
    } catch (error) {
       res.status(500).json({msg:`Internal server error:${error}`}); 
    }


}
export const login = async (req,res)=>{
    console.log("I have been hitted")
    try {
        const {email,password} = req.body;
    if(!email||!password){
        console.log("All fields are required");
        return res.status(400).json({msg:"All fields are required"});
    }
    const existing = await User.findOne({email});
    if(!existing){
        console.log("No such user exists");
        return res.status(400).json({msg:"No such user exists"});
    }
    const isMatch = await bcrypt.compare(password,existing.password);
    if(!isMatch){
        console.log("Invalid creds");
        return res.status(400).json({msg:"Invalid credentials"});
    }
    const token = jwt.sign({id:existing._id},process.env.JWT_SECRET,{
        expiresIn:"1d"
    });
    res.status(201).json({
        msg:"User logged in Successfully",token,uname:existing.uname
    });
    } catch (error) {
       res.status(500).json({msg:`Internal server error:${error}`}); 
    }


}
export const logout = async (req, res) => {
    return res.json({ msg: 'Logged out successfully' });
}
