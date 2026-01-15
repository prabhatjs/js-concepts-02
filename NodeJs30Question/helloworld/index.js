const http=require('http');
const PORT=3000;
//
const server=http.createServer((req,res)=>{
    res.end("hello wold")
})

server.listen(PORT,()=>{
    console.log("server start on PORT 3000");
})