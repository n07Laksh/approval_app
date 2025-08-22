import dotenv from 'dotenv';
dotenv.config();

import { Client } from 'pg';

const client = new Client({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
})
const getClient = () => client;
// client.connect()
//     .then(() => console.log('Connected to the database'))
//     .catch(err => console.error('Connection error', err.stack));

    export default getClient;