import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name: {type:String,required:true,trim:true,minlength:2,maxlength:60},
  email: {type:String,required:true,unique:true,lowercase:true,trim:true,maxlength:120,match:[/^\S+@\S+\.\S+$/,"Please enter a valid email"]},
  password: {type:String,required:true,minlength:8,select:false},
  role: {type:String,enum:["patient","doctor","admin"],default:"patient",required:true},
  refreshTokenHash: {type:String,default:null,select:false}
},{timestamps:true});
export default mongoose.model("User",userSchema);
