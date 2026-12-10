import express from 'express';
import { getProducts, getProduct, getProductSupplier, getFilteredProducts } from './product.js';
import { getSuppliers, getRightSupplier } from './supplier.js';

const router = express.Router();


router.get('/', function (req, res) {
    res.json({ message: 'Hello, welcome to assignment 1a!' });
});


// PRODUCTS + FILTER
router.get('/products', async function (req, res) {
    try {
        const supplierID = req.query.supplier_id;
        const maxQuantity = req.query.max_quantity;

        if (supplierID !== undefined) {
            if (typeof supplierID !== 'string' ||
                supplierID.trim() === '' ||
                !Number.isInteger(Number(supplierID)) ||
                Number(supplierID) < 0) {

                return res.status(400).json({ message: 'Invalid supplier ID' });
            }
        }

        if (maxQuantity !== undefined) {
            if (typeof maxQuantity !== 'string' ||
                maxQuantity.trim() === '' ||
                !Number.isInteger(Number(maxQuantity)) ||
                Number(maxQuantity) < 0) {

                return res.status(400).json({ message: 'Invalid maximum quantity' });
            }
        }

        if (supplierID !== undefined || maxQuantity !== undefined) {
            const filteredProducts = await getFilteredProducts(supplierID, maxQuantity);
            res.status(200).json(filteredProducts);

        } else {
            const allProducts = await getProducts();
            res.status(200).json(allProducts);
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to retrieve products' });
    }
});



// PRODUCTS
router.get('/products/:id', async function (req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 0) {
            return res.status(400).json({ message: 'Invalid product ID' });
        }

        const product = await getProduct(id);

        if (product === undefined) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json(product);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to retrieve product' });
    }
});

router.get('/products/:id/supplier', async function (req, res) {
    try {
        const productID = Number(req.params.id);

        if (!Number.isInteger(productID) || productID < 0) {
            return res.status(400).json({ message: 'Invalid product ID' });
        }

        const productSupplier = await getProductSupplier(productID);

        if (productSupplier === undefined) {
            return res.status(404).json({ message: 'productSupplier not found' });
        }

        res.status(200).json(productSupplier);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to retrieve product supplier' });
    }
});


// SUPPLIERS
router.get('/suppliers', async function (req, res) {
    try {
        const allSuppliers = await getSuppliers();
        res.json(allSuppliers);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to retrieve suppliers' });
    }
});

router.get('/suppliers/:id', async function (req, res) {
    try {
        const supplierID = Number(req.params.id);

        if (!Number.isInteger(supplierID) || supplierID < 0) {
            return res.status(400).json({ message: 'Invalid supplier ID' });
        }

        const foundSupplier = await getRightSupplier(supplierID);

        if (foundSupplier === undefined) {
            return res.status(404).json({ message: 'Supplier not found' });
        }

        res.status(200).json(foundSupplier);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to retrieve supplier' });
    }
});


export default router; 