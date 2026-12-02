const path = require('path');
const config = require('dotenv');
const {Pool} = require('pg');

// Localiza e carrega as variáveis do .env
config.config({
    path: path.resolve(__dirname, '../.env')
});

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
});

module.exports = pool;