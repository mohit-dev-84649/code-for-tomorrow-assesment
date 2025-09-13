import { Request, Response } from "express";
import { connectDb } from "../config/db.config";
import { ResultSetHeader, RowDataPacket } from "mysql2";

let allowedServicesTypes = ['normal', 'vip'];
let allowedPriceOptionsType = ['hourly', 'weekly', 'monthl'];

export let createService = async (req: Request, res: Response) => {

    let db = await connectDb();

    if (db) {

        let categoryId = req.params.categoryId;

        if (!req.body) throw new Error('To add service [name, type] all values are required.');

        let { name, type } = req.body || {};

        type = type.toLowerCase()

        if(!allowedServicesTypes.includes(type)) throw new Error('please enter a valid type.')

        let selectQuery = 'SELECT * FROM category WHERE id = ?';

        let [categoryExists] = await db.execute<RowDataPacket[]>(selectQuery, [categoryId]);

        if (!categoryExists.length) throw new Error('category could not be found. please enter valid id');

        let insertQuery = 'INSERT INTO service(category_id, name, type) values(?, ?, ?)';

        await db.execute<ResultSetHeader>(insertQuery, [categoryExists[0].id, name, type]);

        return res.status(201).json({
            success: true,
            message: 'service has been added successfully',
        })

    }
}

export let updateService = async (req: Request, res: Response) => {

    let db = await connectDb();

    if (db) {

        let categoryId = parseInt(req.params.categoryId);
        let serviceId = parseInt(req.params.serviceId);

        let { name, type, price, duration, options_type, remove_option_id } = req.body || {};

        type = type ? type.toLowerCase() : null;
        options_type = options_type ? options_type.toLowerCase() : null;

        if(type && !allowedServicesTypes.includes(type)) throw new Error('please enter a valid service type.');

        if(options_type && !allowedPriceOptionsType.includes(options_type)) throw new Error('please enter a valid price options type.');

        let selectQuery = 'SELECT * FROM category WHERE id = ?';

        let [categoryExists] = await db.execute<RowDataPacket[]>(selectQuery, [categoryId]);

        if (!categoryExists.length) throw new Error('category could not be found. please enter valid id');

        let serviceQuery = 'SELECT * FROM service WHERE id = ? and category_id = ?';

        let [serviceExists] = await db.execute<RowDataPacket[]>(serviceQuery, [serviceId, categoryId]);

        if(!serviceExists.length) throw new Error('service could not be found. please enter a valid service id');
        
        name = name || serviceExists[0].name;
        type = type || serviceExists[0].type;

        let updateQuery = 'UPDATE service set name = ?, type = ? where id = ?';

        await db.execute(updateQuery, [name, type, serviceId]);

        // add update the price options
        let priceOptionsQuery = 'SELECT * FROM service_price_option WHERE service_id = ?';

        let [priceOptions] = await db.execute<RowDataPacket[]>(priceOptionsQuery, [serviceId]);

        if(priceOptions.length){

            duration = parseInt(duration) || priceOptions[0].duration;
            price = parseInt(price) || priceOptions[0].price;
            options_type = options_type || priceOptions[0].type;

            let updateQuery = 'UPDATE service_price_option SET duration = ?, price = ?, type = ? WHERE service_id = ?';

            await db.execute(updateQuery, [duration, price, options_type, serviceId]);


        } else if(duration && price && options_type){

            let createQuery = 'INSERT INTO service_price_option(service_id, price, duration, type) values(?, ?, ?, ?)'

            await db.execute(createQuery, [serviceId, price, duration, options_type]);

        }

        if(remove_option_id){
            let deleteQuery = 'DELETE FROM service_price_option WHERE id = ?';
            await db.execute(deleteQuery, [remove_option_id]);
        }

        return res.status(201).json({
            success: true,
            message: 'service has been updated successfully',
        })

    }
}