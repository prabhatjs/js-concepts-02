const express=require('express');
const axios=require('axios');
require('dotenv').config();
const app = express();
const api_key = process.env.API_KEY;
const baseUrl = process.env.BASE_URL;

app.get('/convert',async (req,res)=>{
    console.time('writeMany');
    const {from,to,amount}=req.query;
    if(!from||!to||!amount){
        return res.status(400).json({
            error:"pls fill the fields"
        })
    }
    //check amount is valid or not
    const value=parseFloat(amount);
    if(isNaN(amount)||value<=0){
        return res.status(400).json({
            error:"pls inter valid amount"
        })
    }//localhost:5500/convert?from=USD&to=INR&amount=200
         const response = await axios.get(`${baseUrl}/${api_key}/latest/${from}`);
         console.log(response.data.conversion_rates);
        const rates = response.data.conversion_rates;
        if(!rates[to]){
            return res.status(400).json({ error: `Exchange rate for ${to} not available.` });
        }
        const rate=rates[to];
        const covertedrate=rate*value;
        res.status(200).json({
            from:from,
            to:to,
            amount:covertedrate
        })
        console.timeEnd('writeMany');
})

app.listen(5500,()=>{
    console.log('server is runing');
})