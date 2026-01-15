const express=require('express');
const rateLimiter=require('./middleware/Token_Bucket_rate_limit.js');
const rateLimiterExpress=require('./middleware/express_rate_limit.js')
const app=express();
app.use(rateLimiterExpress)
app.get('/',(req,res)=>{
    res.send("Hello there ");
})

app.listen(3000,()=>{
    console.log('server is runing');
})