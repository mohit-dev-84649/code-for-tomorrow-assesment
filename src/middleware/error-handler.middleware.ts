
import { Request, Response, NextFunction } from "express";

export let errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
    res.status(500).json({
        success: false,
        mesage: err.message || 'something went wrong',
    });
}