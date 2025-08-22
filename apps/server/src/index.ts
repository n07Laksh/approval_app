import dotenv from 'dotenv';
dotenv.config();

import express, { Request, Response } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import authRoutes from './routes/auth';
import userRoutes from './routes/user';
import docsRoutes from './routes/document';
import getClient from './database/db';

getClient().connect()
    .then(() => console.log('Connected to the database'))
    .catch(err => console.error('Connection error', err.stack));


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(bodyParser.json());
app.use(cors());

app.get("/", (req: Request, res: Response) => {
    res.send("Welcome to the Approval App API");

    getClient().query("INSERT INTO users (name, password, email) VALUES ($1, $2, $3)", ['laksh', 'abfg', 'john@gmail']);
})

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/docs", docsRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});