import { BaseCommand } from '@dbwebb/tui';
import { getSuppliers } from '../supplier.js';

export class SupplierCommands extends BaseCommand {

    static descriptions = {
        list: 'list - show all suppliers'
    };

    async list() {
        const allSuppliers = await getSuppliers();
        let outputInTerminal = '';

        for (let i = 0; i < allSuppliers.length; i++) {
            let supplier = allSuppliers[i];

            outputInTerminal += `${supplier.id} | ${supplier.name} | ${supplier.email} \n`;
        }

        return outputInTerminal;
    }
}