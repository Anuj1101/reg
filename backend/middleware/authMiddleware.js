const jwt=require('jsonwebtoken')

const authMiddleware=async(req,res,next)=>{
    try {
        const header=req.headers.authorization;
        if(!header||!header.startsWith("Bearer"))return res.status(400).json({message:"header not valid",success:'false'})
        const token=header.split(' ')[1]
        const user=await jwt.verify(token,process.env.JWT_SECRET_KEY)
        req.user=user;
        next()
    } catch (err) {
       return res.status(500).json({message:err.message,
        success:false
       })
    }
}
module.exports=authMiddleware