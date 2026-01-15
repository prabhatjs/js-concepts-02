//user register
const logger=require('../utils/logger');
const {validationRegister}=require('../utils/validation')
const registerUser=async(req,res)=>{
    try {
        logger.info("Register");
        //validation
        const {error}=validationRegister(req.body);
        if(error){
            logger.warn('validation Error',error.details[0])
        }
    } catch (error) {
        
    }
}