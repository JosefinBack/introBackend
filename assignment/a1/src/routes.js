import express from 'express';
import { getProducts, getProductSupplier, getSuppliers } from './product.js';


const router = express.Router();


// PRODUCTS
router.get('/products', async function (req, res) {
    const allProducts = await getProducts();
    res.json(allProducts);
});

router.get('/products/:id', async function (req, res) {
    const id = req.params.id;
    const product = await getProduct(id);
    res.json(product);
});

router.get('/products/:id/supplier', async function (req, res) {
    const productID = req.params.id;
    const productSupplier = await getProductSupplier(productID);
    res.json(productSupplier);
});


// SUPPLIERS
router.get('/suppliers', async function (req, res) {
    const allSuppliers = await getSuppliers();
    res.json(allSuppliers);
});


export default router; 