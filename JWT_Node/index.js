const express=require('express');
const ConnectMono=require('./dbconfig/dbconfig');
const {createUser,login,userinfo}=require('./controller/UserController');
const authcheck=require('./middleware/authmiddle')
const app=express();

app.use(express.json());
app.post('/user/create',createUser);
app.post('/user/login',login);
app.get('/user/getDetail',authcheck,userinfo);


app.listen(3000,()=>{
    ConnectMono();
    console.log('server is running');
})