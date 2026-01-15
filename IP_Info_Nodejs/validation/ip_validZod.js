const { z } = require('zod');

const ipValidation = z.string().ip(); // Zod's built-in IP address validation

module.exports = ipValidation;