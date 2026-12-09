import pool from './database.js';

export async function getProducts() {
    const sql = 'SELECT * FROM product';
    const result = await pool.query(sql);
    return result[0];
}

export async function getProduct(id) {
    const sql = 'SELECT * FROM product WHERE product.id = ?';
    const result = await pool.query(sql, [id]);

    //returnerar objektet 
    return result[0][0];
}

export async function getProductSupplier(productID) {
    const sql = `
    SELECT supplier.* 
    FROM product
    LEFT JOIN supplier
    ON product.supplier_id = supplier.id
    WHERE product.id = ?`;

    const result = await pool.query(sql, [productID]);

    return result[0][0];
}

