const errorHandler=(error,req,res,next)=>{
  console.error(error);
  if(error.code===11000) return res.status(409).json({success:false,message:"A record with this value already exists"});
  if(error.name==="ValidationError") return res.status(400).json({success:false,message:Object.values(error.errors).map(e=>e.message).join(", ")});
  if(error.name==="CastError") return res.status(400).json({success:false,message:"Invalid resource ID"});
  const status=error.statusCode||500;
  return res.status(status).json({success:false,message:status===500?"Internal server error":error.message});
};
export default errorHandler;
