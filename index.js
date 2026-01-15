import fs from 'fs'
//read file is async function its a non bloking IO
fs.readFile('./hello.txt','utf-8',(err,data)=>{
    console.log(data);
})

fs.writeFile('./hello.txt',"I am add on FIle","utf-8",(err,data)=>{
    console.log(data);
})