import { connectDb } from "../config/db.config";
import { Request, Response } from "express";
import { comparePassword, hashPassword } from "../utils/password-hash";
import { RowDataPacket } from "mysql2";
import { UserData } from "../types/type";
import jwt from 'jsonwebtoken';

export let login =  async (req: Request, res: Response) => {

     let db = await connectDb();

     if(db){

        let { email, password } = req.body || {};

        if(!email || !password) return res.status(400).json({
            success: false,
            message: 'email and password is required',
        });

        let existsQuery = 'SELECT * FROM user WHERE email = ?';

        let [row] = await db.execute<RowDataPacket[]>(existsQuery, [email]);

        if(!row.length) return res.status(404).json({
            success: false,
            message: 'user could not be found. please enter a valid email.',
        })

        let hashed = row[0].password;

        let comparedResult = await comparePassword(password, hashed);

        if(!comparedResult) throw new Error('password is wrong. please enter a valid password');

        let payload: UserData = {
            id: row[0].id,
            name: row[0].name,
            email: row[0].email,
        };

        let token = generateToken(payload);

        return res.status(201).json({
            success: true,
            message: 'user have been logged in.',
            data: {
                user: payload,
                token: token
            }
        })

     }
}

export let createAdmin = async (req: Request, res: Response) => {

    let db = await connectDb();
    
    if(db){

    let existsQuery = 'SELECT * FROM user WHERE email = ?';

    let email = 'admin@codesfortomorrow.com';
    let password = await hashPassword('Admin123!@#');
    let name = 'admin';

    let [adminExists] = await db.execute(existsQuery, [email]);

    if(adminExists) return res.status(400).json({
        success: true,
        message: 'admin already existed',
    })

    let query = 'INSERT INTO user(name, email, password) values (?, ?, ?)'
    
    await db.execute(query, [name, email, password]);

    return res.status(201).json({
        success: true,
        message: 'admin inserted.',
    })
  }
}

export let generateToken = (payload: UserData) => {

    let secret = process.env.SECRET || 'my1234secret';
    
    return jwt.sign(payload, secret, {expiresIn: '1h'});

}