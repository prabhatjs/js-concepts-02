const tokens = ["AAAA","AAAA","AAAA","AAAA","AAAA"];
var time = new Date().getTime();
console.log(time);
 const rateLimiter = (req,res,next) => {
    if(tokens.length && new Date().getTime()-time < 20000){
        tokens.pop();
        next();
    }else{
        console.log(new Date().getTime()-time);
        if(new Date().getTime()-time >= 20000){
            const len = tokens.length;
            for(let i=0;i<5-len;i++){
                tokens.push("AAAA");
            }
            time = new Date().getTime();
            rateLimiter(res,res,next);
        }
    else{
        res.send(`Service not available due to excess requests !! , ${new Date().getTime()-time}`);
    }
}
}
module.exports=rateLimiter;