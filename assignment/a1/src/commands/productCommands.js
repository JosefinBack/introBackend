import { BaseCommand } from '@dbwebb/tui';
import { getProductsWithSupplier, getProductAndSupplier, addProduct } from '../product.js';

export class ProductCommands extends BaseCommand {

    static descriptions = {
        list: 'list - Show all products',
        show: 'show <id> - Show  specific product'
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

        if (productID === undefined) {
            return this.fail('ID missing')
        }

        const ID = Number(productID);

        if (!Number.isInteger(ID) || ID < 0) {
            return this.fail('Product id is not a valid number');
        }

        const product = await getProductAndSupplier(productID);

        if (product === undefined || productID === '') {
            return this.fail('Product not found');
        }

        let outputInTerminal = "";

        outputInTerminal += `${product.id} | ${product.name} | ${product.description} | ${product.price} | ${product.quantity} | ${product.supplier_id} | ${product.supplier_name} \n`;

        return outputInTerminal;
    }

    async add(name, description, price, quantity, supplier_id) {

        const newProductID = await addProduct(name, description, price, quantity, supplier_id);

        console.log(newProduct);

        let outputInTerminal = "";

        outputInTerminal = ``;

    }
}