import { PrismaClient } from "@prisma/client";

const prisma=new PrismaClient({
    log:["query"]
});


export const signup=async(req,res)=>{
    console.log(3);
    const {name,email,password,role}=req.body;
    console.log(name,email,password,role)
    try {
        //check user exist 
    let user=await prisma.user.findUnique({where:{email}})
    console.log(user)
    if(user){
        return res.status(400).json({
            message:"User Already Exist"
        })
    }
    //new user create
    const newUser=await prisma.user.create({
        data:{
            name,
            email,
            password,
            role
        }
    }) 
    return res.status(200).json({
        data:newUser,
        message:"User Created Successfully..."
})
    } catch (error) {
        return res.status(400).json({
            message:"Something is wrong",
            error:error.message
        })
    }
}

