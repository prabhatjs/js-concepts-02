//  the worker thread module enables the use of thread that execute javascript in parallel.
//  code executed in worker thread run in separate child process ,priventing it from blocking your main thread.
//  the cluster module can be used to run multiple instances of node js that can distribute workloads.
//  workers_thread module allow runnig multiple application thread within a single node js instance.
//  when process isolation is not needed,that is no separtae instances of v8, event loop and memory are need yiu should use worker_threads.

const http=require("http");
const{Worker}=require('node:worker_threads')

const server=http.createServer( (req,res)=>{
    if(req.url==="/"){
        res.writeHead(200,{"content-type":"text/plain"});
         res.end("Home Page");
    }else if(req.url==="/slow-page"){
        const worker=new Worker('./worker-thread.js')
        worker.on("message",(j)=>{
            res.writeHead(200,{"content-type":"text/plain"});
            res.end(`SLow Page",${j}`);
        })
       
    }
});
server.listen(8000,()=>{
    console.log("server is running");
})