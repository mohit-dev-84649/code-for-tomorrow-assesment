import mysql, {Connection} from 'mysql2/promise';

let db: Connection;

export const connectDb = async () => {
    try {
    db = await mysql.createConnection({
    host: process.env.HOST,
    database: process.env.DATABASE,
    user: process.env.USER,
    password: process.env.PASSWORD,
});

if(!db) throw new Error('database connection error occured');

console.log('database connected');

return db;

} catch(error){
    console.log('error while database connection: ', error);
}
}