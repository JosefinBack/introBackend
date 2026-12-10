import pool from './database.js';

export async function getSuppliers() {
    const sql = 'SELECT * FROM supplier';
    const result = await pool.query(sql);
    return result[0];
}


export async function getRightSupplier(id) {
    const sql = 'SELECT * FROM supplier WHERE supplier.id = ?';
    const result = await pool.query(sql, [id]);

    //returnerar objektet 
    return result[0][0];
}