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
    WHERE product.id = ?
    `;

    const result = await pool.query(sql, [productID]);

    return result[0][0];
}


//FILTER

export async function getFilteredProducts(supplierID, maxQuantity) {
    let sql = 'SELECT * FROM product';
    const values = [];

    if (supplierID !== undefined) {
        sql += ' WHERE supplier_id = ?';
        values.push(supplierID);
    }

    if (maxQuantity !== undefined) {

        if (values.length > 0) {
            sql += ' AND quantity <= ?';
        } else {
            sql += ' WHERE quantity <= ?';
        }

        values.push(maxQuantity);
    }

    const result = await pool.query(sql, values);
    return result[0];
}


// FOR productCommands.js

export async function getProductsWithSupplier() {
    const sql = `
    SELECT product.*, supplier.name AS supplier_name
    FROM product
    LEFT JOIN supplier
    ON product.supplier_id = supplier.id
    `;

    const result = await pool.query(sql);
    return result[0];
}


export async function getProductAndSupplier(productID) {
    const sql = `
    SELECT product.*, supplier.name AS supplier_name 
    FROM product
    LEFT JOIN supplier
    ON product.supplier_id = supplier.id
    WHERE product.id = ?
    `;

    const result = await pool.query(sql, [productID]);

    return result[0][0];
}

export async function addProduct(name, description, price, quantity, supplier_id) {

    const sql = `
    INSERT INTO product (name, description, price, quantity, supplier_id) VALUES 
    (?, ?, ?, ?, ?);
    `;

    const result = await pool.query(sql, [name, description, price, quantity, supplier_id]);

    return result[0].insertId;
}