const { status } = require("init");

//cusmote error class
class apiError extends Error{
    constructor(message,statuscode){
        super(message)
        this.statuscode=statuscode;
        this.name="API ERROR";
    }
}

const asyncHandler=(fn)=>(req,res,next)=>{
    Promise.resolve(fn(req,res,next)).catch(next);
}

const globalErrorHandler=(err,req,res,next)=>{
    if(err instanceof apiError){
        return res.status(err.statuscode).json({
            status:'ERROR',
            message:err.message
        })
    }
}