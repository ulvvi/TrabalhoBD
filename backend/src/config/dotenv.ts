export default function configDotenv() {
  const result = require('dotenv').config();
  // In production, .env file won't exist - env vars come from platform
  if (result.error && result.error.code !== 'ENOENT') { 
    console.warn('[dotenv] .env not found, continuing with process.env');
    throw result.error; 
  }
}