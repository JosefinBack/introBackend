import express from 'express';
import { getProducts, getProduct, getProductSupplier } from './product.js';
import { getSuppliers } from './supplier.js';

const router = express.Router();


// PRODUCTS
router.get('/products', async function (req, res) {
    try {
        const allProducts = await getProducts();
        res.json(allProducts);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to retrieve products' });
    }

});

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
        res.status(500).json({ message: 'Failed to retrieve product' });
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
        res.status(500).json({ message: 'Failed to retrieve product supplier' });
    }
});


// SUPPLIERS
router.get('/suppliers', async function (req, res) {
    try {
        const allSuppliers = await getSuppliers();
        res.json(allSuppliers);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to retrieve suppliers' });
    }
});


export default router; 