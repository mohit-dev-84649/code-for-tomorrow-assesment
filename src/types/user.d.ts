import { Request } from "express";
import { UserData } from "./type";

export interface AuthRequest extends Request {
    user: UserData
}
