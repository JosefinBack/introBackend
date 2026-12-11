import { BaseCommand } from '@dbwebb/tui';
import { getProductsWithSupplier, getProductAndSUpplier } from '../product.js';

export class ProductCommands extends BaseCommand {

    static descriptions = {
        list: 'list - Show all products'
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
        const product = await getProductAndSUpplier(productID);

        const ID = Number(productID);

        if (!Number.isInteger(ID) || ID < 0) {
            return this.fail('Product id is not a valid number');
        }

        if (product === undefined) {
            return this.fail('Product not found');
        }

        let outputInTerminal = "";

        outputInTerminal += `${product.id} | ${product.name} | ${product.description} | ${product.price} | ${product.quantity} | ${product.supplier_id} | ${product.supplier_name} \n`;

        return outputInTerminal;
    }
}