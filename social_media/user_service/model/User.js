const mongoose=require("mongoose");
const argon2=require('argon2');
//schema
const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        match: [/\S+@\S+\.\S+/, 'is invalid'],
        trim:true,
        lowercase:true,
    },
    password:{
        type:String,
        required:true,
    }, 
    role: {
        type: String,
        enum: ['admin', 'user', 'moderator'], // Define possible roles
        default: 'user' // Default role is 'user'
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
},{
    timestamps:true,
})

//save password 
userSchema.pre('save',async function(next) {
    if(this.isModified('password')){
        try {
           this.password=await argon2.hash(this.password)
        } catch (error) {
            return next(error);
        }
    }
})
//password compare 
userSchema.method.comaparePassword=async function(candidatepassword){
    try {
        return await argon2.verify(this.password,candidatepassword)
    } catch (error) {
        throw error;
    }
}
//create index
userSchema.index({username:'text'});
const User=mongoose.model('User',userSchema);
module.exports=User;