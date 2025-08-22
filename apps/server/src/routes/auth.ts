import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';

const router = express.Router()

router.post("/login", async (req: Request, res: Response) => {
    res.status(200).json({
        message: "Login route is not implemented yet, but it's route is working fine"
    });
})

router.post("/signup", async (req: Request, res: Response) => {
    res.status(201).json({
        message: "Signup route is not implemented yet, but it's route is working fine"
    });
})


export default router;
