import {createHash} from "crypto";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
const hashToken = token => createHash("sha256").update(token).digest("hex");
const makeAccess = user => jwt.sign({id:user._id.toString(),role:user.role},process.env.JWT_ACCESS_SECRET,{expiresIn:"15m"});
const makeRefresh = user => jwt.sign({id:user._id.toString()},process.env.JWT_REFRESH_SECRET,{expiresIn:"7d"});
const safeUser = user => ({id:user._id,name:user.name,email:user.email,role:user.role});
const issueTokens = async user => {
  const accessToken=makeAccess(user), refreshToken=makeRefresh(user);
  user.refreshTokenHash=hashToken(refreshToken); await user.save();
  return {accessToken,refreshToken};
};
export const register = async (req,res,next) => {
  try {
    const {name,email,password}=req.body;
    if(typeof name!=="string"||typeof email!=="string"||typeof password!=="string"||!name.trim()||!email.trim()||!password)
      return res.status(400).json({success:false,message:"Name, email and password are required"});
    if(password.length<8) return res.status(400).json({success:false,message:"Password must be at least 8 characters"});
    const normalized=email.trim().toLowerCase();
    if(await User.findOne({email:normalized})) return res.status(409).json({success:false,message:"Email is already registered"});
    const user=await User.create({name:name.trim(),email:normalized,password:await bcrypt.hash(password,12),role:"patient"});
    const tokens=await issueTokens(user);
    return res.status(201).json({success:true,message:"Registration successful",user:safeUser(user),...tokens});
  } catch(error){next(error);}
};
export const login = async (req,res,next) => {
  try {
    const {email,password}=req.body;
    if(typeof email!=="string"||typeof password!=="string"||!email||!password)
      return res.status(400).json({success:false,message:"Email and password are required"});
    const user=await User.findOne({email:email.trim().toLowerCase()}).select("+password +refreshTokenHash");
    if(!user||!(await bcrypt.compare(password,user.password))) return res.status(401).json({success:false,message:"Invalid email or password"});
    const tokens=await issueTokens(user);
    return res.json({success:true,message:"Login successful",user:safeUser(user),...tokens});
  } catch(error){next(error);}
};
export const refreshAccessToken = async (req,res,next) => {
  try {
    const token=req.body.refreshToken;
    if(typeof token!=="string"||!token) return res.status(401).json({success:false,message:"Refresh token is required"});
    let decoded;
    try{decoded=jwt.verify(token,process.env.JWT_REFRESH_SECRET);}
    catch{return res.status(401).json({success:false,message:"Invalid or expired refresh token"});}
    const user=await User.findById(decoded.id).select("+refreshTokenHash");
    if(!user||!user.refreshTokenHash||user.refreshTokenHash!==hashToken(token))
      return res.status(401).json({success:false,message:"Refresh token is invalid or already used"});
    const tokens=await issueTokens(user);
    return res.json({success:true,message:"Tokens refreshed",...tokens});
  } catch(error){next(error);}
};
export const logout = async (req,res,next) => {
  try {
    const token=req.body.refreshToken;
    if(typeof token!=="string"||!token) return res.status(400).json({success:false,message:"Refresh token is required"});
    let decoded;
    try{decoded=jwt.verify(token,process.env.JWT_REFRESH_SECRET);}
    catch{return res.json({success:true,message:"Logged out"});}
    const user=await User.findById(decoded.id).select("+refreshTokenHash");
    if(user&&user.refreshTokenHash===hashToken(token)){user.refreshTokenHash=null;await user.save();}
    return res.json({success:true,message:"Logged out successfully"});
  } catch(error){next(error);}
};
export const getMe = (req,res) => res.json({success:true,user:safeUser(req.user)});
