const logger=require('../utils/logger');

const Errorhandler=(err,req,res,next)=>{
   logger.error(err.stack);

   res.status(err.status|| 500).json({
    message:err.message||'Server error'
   })
    
}

module.exports=Errorhandler;