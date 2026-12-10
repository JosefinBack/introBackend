const baseURL = 'http://localhost:3000/api';

const tests = [
    // WELCOME ROUTE
    { name: 'Welcome route', path: '/', status: 200, type: 'welcome' },

    // SINGLE PRODUCT
    { name: 'Product 1', path: '/products/1', status: 200, type: 'product', id: 1 },
    { name: 'Product 5', path: '/products/5', status: 200, type: 'product', id: 5 },
    { name: 'Product not found', path: '/products/999', status: 404 },
    { name: 'Invalid product ID', path: '/products/abc', status: 400 },
    { name: 'Negative product ID', path: '/products/-2', status: 400 },
    { name: 'Decimal product ID', path: '/products/1.5', status: 400 },

    // PRODUCT SUPPLIER
    { name: 'Supplier of product 1', path: '/products/1/supplier', status: 200, type: 'supplier', id: 1 },
    { name: 'Supplier of product 5', path: '/products/5/supplier', status: 200, type: 'supplier', id: 2 },
    { name: 'Product supplier not found', path: '/products/999/supplier', status: 404 },
    { name: 'Invalid product ID for supplier', path: '/products/abc/supplier', status: 400 },
    { name: 'Negative product ID for supplier', path: '/products/-2/supplier', status: 400 },
    { name: 'Decimal product ID for supplier', path: '/products/1.5/supplier', status: 400 },

    // ALL SUPPLIERS
    { name: 'All suppliers', path: '/suppliers', status: 200, type: 'supplierList' },

    // SINGLE SUPPLIER
    { name: 'Supplier 1', path: '/suppliers/1', status: 200, type: 'supplier', id: 1 },
    { name: 'Supplier 2', path: '/suppliers/2', status: 200, type: 'supplier', id: 2 },
    { name: 'Supplier not found', path: '/suppliers/999', status: 404 },
    { name: 'Invalid supplier ID', path: '/suppliers/abc', status: 400 },
    { name: 'Negative supplier ID', path: '/suppliers/-2', status: 400 },
    { name: 'Decimal supplier ID', path: '/suppliers/1.5', status: 400 }
];

function checkProduct(data, expectedID) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        throw new Error('Expected a single product object');
    }

    if (data.id !== expectedID) {
        throw new Error(`Expected product ID ${expectedID}, got ${data.id}`);
    }

    if (typeof data.name !== 'string' ||
        typeof data.description !== 'string' ||
        typeof data.price !== 'number' ||
        typeof data.quantity !== 'number' ||
        typeof data.supplier_id !== 'number') {

        throw new Error('Incorrect product properties or data types');
    }
}

function checkSupplier(data, expectedID) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        throw new Error('Expected a single supplier object');
    }

    if (data.id !== expectedID) {
        throw new Error(`Expected supplier ID ${expectedID}, got ${data.id}`);
    }

    if (typeof data.name !== 'string' ||
        typeof data.email !== 'string') {

        throw new Error('Incorrect supplier properties or data types');
    }
}

async function runTests() {
    let passed = 0;

    for (const test of tests) {
        try {
            const response = await fetch(baseURL + test.path, {
                signal: AbortSignal.timeout(5000)
            });

            const data = await response.json();

            if (response.status !== test.status) {
                throw new Error(
                    `Expected status ${test.status}, got ${response.status}`
                );
            }

            if (test.status === 200) {

                if (test.type === 'welcome') {
                    if (!data || typeof data.message !== 'string') {
                        throw new Error('Expected a welcome message');
                    }
                }

                if (test.type === 'product') {
                    checkProduct(data, test.id);
                }

                if (test.type === 'supplier') {
                    checkSupplier(data, test.id);
                }

                if (test.type === 'supplierList') {
                    if (!Array.isArray(data)) {
                        throw new Error('Expected an array of suppliers');
                    }

                    if (data.length !== 2) {
                        throw new Error(
                            `Expected 2 suppliers, got ${data.length}`
                        );
                    }

                    const ids = [];

                    for (const supplier of data) {
                        ids.push(supplier.id);
                        checkSupplier(supplier, supplier.id);
                    }

                    ids.sort(function (a, b) {
                        return a - b;
                    });

                    if (JSON.stringify(ids) !== JSON.stringify([1, 2])) {
                        throw new Error('Incorrect supplier IDs');
                    }
                }

            } else {
                if (!data ||
                    typeof data !== 'object' ||
                    Array.isArray(data) ||
                    !(typeof data.message === 'string' ||
                        typeof data.error === 'string')) {

                    throw new Error('Expected a JSON error message');
                }
            }

            passed++;
            console.log(`PASS: ${test.name} (${response.status})`);

        } catch (error) {
            console.log(`FAIL: ${test.name} - ${error.message}`);
        }
    }

    console.log(`\n${passed}/${tests.length} tests passed!`);

    if (passed !== tests.length) {
        process.exitCode = 1;
    }
}

runTests();