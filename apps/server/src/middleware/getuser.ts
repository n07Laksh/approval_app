import dotenv from 'dotenv';
dotenv.config();
import { Request, Response, NextFunction } from 'express';

const secretKey = process.env.JWT_SECRET_KEY;

export function getUser(req: Request, res: Response, next: NextFunction) {

    req.user = {
        id: 1,
        name: "John Doe",
        email: "fjgjg"
    };
    next()

}