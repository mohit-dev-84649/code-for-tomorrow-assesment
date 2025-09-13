import jwt from 'jsonwebtoken';
import { Response, Request,  NextFunction } from 'express';
import { AuthRequest } from '../types/user';
import { UserData } from '../types/type';

export let authenticate = (req: Request, _res: Response, next: NextFunction ) => {

    let reqHeader = req.headers['authorization'];

    if(!reqHeader) throw new Error('invalid token please login again.');

    let token = reqHeader.split(" ")[1];

    let secret = process.env.JWT_SECRET || 'my1234secret';

    let payload = jwt.verify(token, secret);

    (req as AuthRequest).user = payload as UserData;

    next();

}