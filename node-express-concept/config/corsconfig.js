const cors=require('cors');

const configCors=()=>{
    return cors({
        //origin--which origin allow to access api
        origin:(origin,callback)=>{
            const allowOrigins=[
                'http://localhost:3000',

            ]
            if(!origin||allowOrigins.indexOf(origin)!==-1){
                callback(null,true)//give permission req can be allow 
            }else{
                callback(new Error("Not allow by cors"))

            }
           
        },
        methods:['GET','POST','PUT','DELETE'],
        allowedHeaders:[
            'Content-Type',
            "Authorization",
            'Accept-Version'
        ],
        exposedHeaders:['X-Total-Count','Content-Range'],
        credentials:true,//enable support cookies 
        preflightContinue:false,
        maxAge:600,//caches pre flight response for 10 mins
        optionsSuccessStatus:204

    })
}

module.exports={configCors}