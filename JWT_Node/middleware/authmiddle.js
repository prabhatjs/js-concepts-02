const JWT=require('jsonwebtoken');

const authcheck=(req,res,next)=>{
    const authheader=req.headers.authorization;
    if(!authheader || !authheader.startsWith('Bearer')){
        return res.status(403).json({
            message:"token is not decoded"
        })
    }
    //get authHeader
    const token=authheader.split(' ')[1];
    try {
    const decode=JWT.verify(token,"Secratekeynotbrokenbyyou");
    if(decode.id){
        req.id=decode.id;
        next();
    }  else{
        return res.status(403).json({})
    }
    } catch (error) {
        return res.status(403).json({message:"user credential is error"})
    }
}

module.exports=authcheck;