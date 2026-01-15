const UserSchema=require('../model/userModel');
const bcrypt=require('bcrypt');
const JWT=require('jsonwebtoken');
async function createUser(req,res){
    console.log(req.body);
    const {username,email,password} = req.body;
    console.log(req.body);
    try {
        if(!username||!email||!password){
            return res.status(400).json({
                mesg:"fields are required"
            })
        }
        const userExits=await UserSchema.findOne({email});
        if(userExits){
            return res.status(201).json({
                mesg:"User already exists"
            })
        }
        let salt=await bcrypt.genSalt(10);
        const hashedpassword=await bcrypt.hash(password,salt);
        const newUser=UserSchema.create({
            username,
            email,
            password:hashedpassword
        })
        return res.status(200).json({
            success:true,
            message:"User Created successfully",
            Users:
                newUser
            
        })
    } catch (error) {
        return res.status(400).json({
            error:error
        })       
    }
}

async function login(req,res){
    const {username,password}=req.body;

    const userExist=await UserSchema.findOne({
      username:username
    })
    if(!userExist){
        return res.status(400).json({
            message:"User is not registered"
        })
    }
    const matchPassword=await bcrypt.compare(password,userExist.password);
    if(matchPassword){
        //token genrate.....

        const token=JWT.sign({id:userExist._id},"Secratekeynotbrokenbyyou",{expiresIn:'1h'})
        res.json({token:token});
        return;
    }else{
    res.status(411).json({
        message:"error while login in..."
    })
    }
}

async function userinfo() {
    console.log("user");
}

module.exports={createUser,login,userinfo}