import dotenv from 'dotenv/config.js';

export const ENV = {
    PORT:process.env.PORT || 5001,
    MONGO_URI:process.env.MONGO_URI
}; 