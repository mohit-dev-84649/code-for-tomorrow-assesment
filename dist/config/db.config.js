import mysql from 'mysql2/promise';
let db;
try {
    db = await mysql.createConnection({
        host: process.env.DATABASE_HOST,
        database: process.env.DATABASE_NAME,
        user: process.env.USER_NAME,
        password: process.env.PASSWORD,
    });
    console.log('database connected');
}
catch (error) {
    console.log('error while database connection: ', error);
}
export default db;
