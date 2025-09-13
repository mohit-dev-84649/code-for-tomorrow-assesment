import { Router } from "express";
import { createAdmin, login } from "../controller/auth.controller";

let authRouter = Router();

authRouter.get('/admin', createAdmin);
authRouter.post('/login', login);

export default authRouter;