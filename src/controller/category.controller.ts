import { Request, Response } from "express";
import { connectDb } from "../config/db.config";
import { ResultSetHeader, RowDataPacket } from "mysql2";

export let createCategory = async (req: Request, res: Response) => {

    let db = await connectDb();

    if (db) {

        let { name } = req.body || {};

        if (!name) throw new Error('name can not be empty');

        let query = 'INSERT INTO category(name) values(?)';

        await db.execute<ResultSetHeader>(query, [name]);

        return res.status(201).json({
            success: true,
            message: 'category has been added successfully.',
        })

    }

}

export let getAll = async (req: Request, res: Response) => {

    let db = await connectDb();

    if (db) {


        let query = 'SELECT * from category';

        let [row] = await db.execute<RowDataPacket[]>(query);

        return res.status(201).json({
            success: true,
            message: 'category has been found successfully.',
            data: row,
        })

    }
}

export let updateCategory = async (req: Request, res: Response) => {

    let db = await connectDb();

    if (db) {

        let { name } = req.body || {};

        if (!name) throw new Error('name can not be empty');

        let id = parseInt(req.params.categoryId);

        let selectQuery = 'SELECT * FROM category WHERE id = ?';

        let [categoryExists] = await db.execute<RowDataPacket[]>(selectQuery, [id]);

        if (!categoryExists.length) throw new Error('category could not be found. please enter valid id');

        let query = 'UPDATE category SET name = ? WHERE id = ?';

        await db.execute(query, [name, id]);

        return res.status(201).json({
            success: true,
            message: 'category has been updated successfully.',
        })

    }

}

export let deleteCategory = async (req: Request, res: Response) => {

    let db = await connectDb();

    if (db) {

        let id = parseInt(req.params.categoryId);

        let selectQuery = 'SELECT * FROM category WHERE id = ?';

        let [categoryExists] = await db.execute<RowDataPacket[]>(selectQuery, [id]);

        if (!categoryExists.length) throw new Error('category could not be found. please enter valid id');

        let query = 'DELETE FROM category WHERE id = ?';

        await db.execute(query, [id]);

        return res.status(201).json({
            success: true,
            message: 'category has been deleted successfully.',
        })

    }
}

export let serviceList = async (req: Request, res: Response) => {

    let db = await connectDb();

    if (db) {

        let categoryId = parseInt(req.params.categoryId);

        let query = 'SELECT * from category where id = ?';

        let [row] = await db.execute<RowDataPacket[]>(query, [categoryId]);

        if (!row.length) throw new Error('category could not be found please enter a valid id');

        let serviceQuery = `SELECT service.*, service_price_option.* 
        FROM service LEFT JOIN service_price_option ON 
        service.id = service_price_option.service_id where category_id = ?`;

        let [services] = await db.execute<RowDataPacket[]>(serviceQuery, [categoryId]);

        return res.status(201).json({
            success: true,
            message: 'services has been found successfully.',
            data: services,
        })

    }
}

export let deleteService = async (req: Request, res: Response) => {

    let db = await connectDb();

    if (db) {

        let categoryId = parseInt(req.params.categoryId);

        let query = 'SELECT * FROM category where id = ?';

        let [row] = await db.execute<RowDataPacket[]>(query, [categoryId]);

        if (!row.length) throw new Error('category could not be found please enter a valid id');

        let serviceId = parseInt(req.params.serviceId);

        let serviceQuery = 'SELECT * FROM service where id = ?';

        let [service] = await db.execute<RowDataPacket[]>(serviceQuery, [serviceId]);

        if (!service.length) throw new Error('service could not be found please enter a valid id');

        let deleteQuery = 'DELETE FROM service where id = ?';

        await db.execute(deleteQuery, [serviceId]);

        return res.status(201).json({
            success: true,
            message: 'service has been deleted successfully.',
        })

    }

}