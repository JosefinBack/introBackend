// Terminalprogrammet.

import { CommandRegistry, TuiShell } from '@dbwebb/tui';
import { ProductCommands } from './src/commands/productCommands.js';

const registry = new CommandRegistry();
registry.register('product', new ProductCommands());

const shell = new TuiShell(registry, {
    welcomeMessage: 'Welcome to the Bookshop!'
});

shell.start();