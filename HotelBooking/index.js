import express from 'express'
import router from './Routes/index.js';
const app=express();
app.use(express.json());
// app.route('/api/v1/booking',);
// app.route('/api/v1/hotels',);
// app.route('/api/v1/rooms',);
app.use('/api/v1',router)

app.listen(3000,()=>{
    console.log("server run on port 3000");
})

export default app;