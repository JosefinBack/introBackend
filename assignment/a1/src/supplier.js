import pool from './database.js';

export async function getSuppliers() {
    const sql = 'SELECT * FROM supplier';
    const result = await pool.query(sql);
    return result[0];
}
