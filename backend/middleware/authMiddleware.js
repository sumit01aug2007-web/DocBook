import jwt from "jsonwebtoken";
import User from "../models/User.js";
const protect=async(req,res,next)=>{
  try{
    const header=req.headers.authorization;
    if(!header?.startsWith("Bearer ")) return res.status(401).json({success:false,message:"Authentication required"});
    const decoded=jwt.verify(header.split(" ")[1],process.env.JWT_ACCESS_SECRET);
    const user=await User.findById(decoded.id);
    if(!user) return res.status(401).json({success:false,message:"User account no longer exists"});
    req.user=user; next();
  }catch(error){
    if(["TokenExpiredError","JsonWebTokenError"].includes(error.name)) return res.status(401).json({success:false,message:"Invalid or expired access token"});
    next(error);
  }
};
export default protect;
