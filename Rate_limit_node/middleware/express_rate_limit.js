const expressratelimit=require('express-rate-limit');

const rateLimiterExpress=expressratelimit({
    windowMs:1*60*100,
    max:10,
    message:"To Many request"
})

module.exports=rateLimiterExpress;

// windowMs: The time window in which requests are counted.
//  In this case, it's set to 15 minutes (15 * 60 * 1000 milliseconds).

// max: The maximum number of requests allowed from a single IP in the time window. 
// Here, it’s set to 10 requests.
// message: The response message sent to the client when they exceed the rate limit.