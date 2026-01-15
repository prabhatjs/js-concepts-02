const mongoose=require('mongoose');
const dotenv=require('dotenv').config();
async function ConnectMono() {
    try {
       await mongoose.connect(process.env.MONGODB_URL);
       console.log("DB Connet");
       } catch (error) {
        console.log("unable to connect mongodb check db connection")    ;
        console.log(error);
    }
}

module.exports=ConnectMono;