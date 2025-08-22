import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response } from "express";

const router = express.Router();


router.get("/:id", (req: Request, res: Response) => {
    res.status(200).json({
        message: "User route is working fine"
    });
});

router.get("/image/:id", (req: Request, res: Response) => {
    res.status(200).json({
        message: "User image route is working fine"
    });
});

router.put("/image/:id", (req: Request, res: Response) => {
    res.status(200).json({
        message: "User image update route is working fine"
    });
});

export default router;