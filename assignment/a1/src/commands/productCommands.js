import { BaseCommand } from '@dbwebb/tui';
import { getProductsWithSupplier, getProductAndSupplier, addProduct } from '../product.js';
import { getSuppliers } from '../supplier.js';

export class ProductCommands extends BaseCommand {

    static descriptions = {
        list: 'list - Show all products',
        show: 'show <id> - Show a specific product',
        add: 'add <name> <description> <price> <quantity> <supplier_id> - Add a new product'
    };

    async list() {
        const allProducts = await getProductsWithSupplier();

        let outputInTerminal = "";

        for (let i = 0; i < allProducts.length; i++) {
            const product = allProducts[i];

            outputInTerminal += `${product.id} | ${product.name} | ${product.description} | ${product.price} | ${product.quantity} | ${product.supplier_id} | ${product.supplier_name} \n`;
        }
        return outputInTerminal;
    }


    async show(productID) {

        if (productID === undefined || productID.trim() === '') {
            return this.fail('ID missing')
        }

        const ID = Number(productID);

        if (!Number.isInteger(ID) || ID < 0) {
            return this.fail('Product id is not a valid number');
        }

        const product = await getProductAndSupplier(ID);

        if (product === undefined) {
            return this.fail('Product not found');
        }

        let outputInTerminal = "";

        outputInTerminal += `${product.id} | ${product.name} | ${product.description} | ${product.price} | ${product.quantity} | ${product.supplier_id} | ${product.supplier_name} \n`;

        return outputInTerminal;
    }

    async add(name, description, price, quantity, supplier_id) {

        const productPrice = Number(price);
        const productQuantity = Number(quantity);
        const supplierID = Number(supplier_id);


        if (name === undefined || name.trim() === '') {
            return this.fail('Argument "name" is missing');
        }

        if (description === undefined || description.trim() === '') {
            return this.fail('Argument "description" is missing');
        }

        if (price === undefined || price.trim() === '' ||
            !Number.isFinite(productPrice) || productPrice < 0) {
            return this.fail('Argument "price" is missing or invalid');
        }

        if (quantity === undefined || quantity.trim() === '' ||
            !Number.isInteger(productQuantity) || productQuantity < 0) {
            return this.fail('Argument "quantity" is missing or invalid');
        }

        if (supplier_id === undefined || supplier_id.trim() === '' ||
            !Number.isInteger(supplierID) || supplierID < 0) {
            return this.fail('Argument "supplier_id" is missing or invalid');
        }

        // Check that the supplier exists in the database
        const allSuppliers = await getSuppliers();

        const matchingSupplier = allSuppliers.find(function (supplier) {
            return supplier.id === supplierID;
        });

        if (matchingSupplier === undefined) {
            return this.fail('Supplier does not exist');
        }


        const newProductID = await addProduct(name, description, productPrice, productQuantity, supplierID);
        let outputInTerminal = "";

        outputInTerminal = `Product successfully added! ID: ${newProductID}`;

        return outputInTerminal;
    }
}