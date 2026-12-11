// Terminalprogrammet.

import { CommandRegistry, TuiShell } from '@dbwebb/tui';
import { ProductCommands } from './src/commands/productCommands.js';
import { SupplierCommands } from './src/commands/supplierCommands.js';

const commands = new CommandRegistry();
commands.register('product', new ProductCommands());
commands.register('supplier', new SupplierCommands());


const shell = new TuiShell(commands, {
    welcomeMessage: 'Welcome to the Bookshop!'
});

shell.start();