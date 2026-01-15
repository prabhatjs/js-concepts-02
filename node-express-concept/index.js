require('dotenv').config();

const express=require('express');
const {configCors}=require('./config/corsconfig')
const { requestLogger, addTimeStamp } = require('./middleware/customemiddleware');

const port=process.env.port;
const app=express();
app.use(requestLogger());
app.use(addTimeStamp())
app.use(configCors());
app.use(express.json());

app.listen(port,()=>{
    console.log('server is run',port);
})