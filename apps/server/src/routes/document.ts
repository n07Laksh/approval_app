import dotenv from 'dotenv';
dotenv.config();

import express, { Request, Response } from 'express';

const router = express.Router();

router.post("/submit", async (req: Request, res: Response) => {
    res.status(201).json({
        message: "Document creation route is not implemented yet, but it's route is working fine"
    });
});

router.get("/pendings", async (req: Request, res: Response) => {
    res.status(200).json({
        message: "Pending documents route is not implemented yet, but it's route is working fine"
    });
});

router.get("/approved", async (req: Request, res: Response) => {
    res.status(200).json({
        message: "Approved documents route is not implemented yet, but it's route is working fine"
    });
});

export default router;