const express = require('express');
const axios = require('axios');
const ipValidation = require('./validation/ip_validZod'); // Assuming you have a Zod validation for the IP address.
require('dotenv').config();
const app = express();

const api_key = process.env.API_KEY;
const baseUrl = process.env.BASE_URL;

console.log("Server is running...");
app.get('/api/info', async (req, res) => {
  try {
    // Get the IP address from the query string
    const ip = req.query.ip; 
     const validatedIp = ipValidation.parse(ip); 
    if (!validatedIp) {
      return res.status(400).json({
        message:error|| "Incorrect IP format or missing IP."
      });
    }
    const response = await axios.get(`${baseUrl}/${validatedIp}?access_key=${api_key}`);
    // console.log(response);
    // Return the response to the client
    res.status(200).json({
      message: "Data retrieved successfully.",
      data: response.data 
    });
    
  } catch (error) {
    if (error.response) {
      // Axios error response
      return res.status(error.response.status).json({
        error: error.response.data
      });
    } else {
      return res.status(400).json({
        error: error.message || 'An unexpected error occurred.'
      });
    }
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
