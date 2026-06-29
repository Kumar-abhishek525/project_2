const jwt = require("jsonwebtoken");

const authMiddleware = (req,res,next) =>{
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
       succes:false,
       message:"please log in first"
        });
    }

    try{

        const decode = jwt.verify(token, process.env.SECRET_KEY);
        req.user = decode;
        next();
    }
    catch(err){
        return res.status(401).json({
            success:false,
            message:"Invlaid token",
            error:err
        })
    }
 };
 module.exports =authMiddleware;