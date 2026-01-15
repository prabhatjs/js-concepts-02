const joi =require('joi');

const validationRegister=(data)=>{
    const schema=joi.object({
        username:joi.string.min(3).max(25).required(),
        email:joi.string().required(),
        password:joi.string.min(6).required()

    })
    return schema.validate(data)
}

module.exports=validationRegister;