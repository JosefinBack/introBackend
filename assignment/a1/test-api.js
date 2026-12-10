const baseURL = 'http://localhost:3000/api/products';

const tests = [
    { name: 'No filters', query: '', status: 200, ids: [1, 2, 3, 4, 5, 6, 7] },
    { name: 'Supplier filter', query: '?supplier_id=2', status: 200, ids: [4, 5, 6, 7] },
    { name: 'Quantity filter', query: '?max_quantity=5', status: 200, ids: [2, 5, 7] },
    { name: 'Combined filters', query: '?supplier_id=2&max_quantity=5', status: 200, ids: [5, 7] },
    { name: 'No matching products', query: '?supplier_id=999', status: 200, ids: [] },
    { name: 'Invalid supplier ID', query: '?supplier_id=abc', status: 400 },
    { name: 'Negative supplier ID', query: '?supplier_id=-2', status: 400 },
    { name: 'Decimal supplier ID', query: '?supplier_id=1.5', status: 400 },
    { name: 'Invalid quantity', query: '?max_quantity=abc', status: 400 },
    { name: 'Negative quantity', query: '?max_quantity=-5', status: 400 },
    { name: 'Decimal quantity', query: '?max_quantity=2.5', status: 400 },
    { name: 'Empty filter', query: '?supplier_id=', status: 400 },
    { name: 'Repeated filter', query: '?supplier_id=1&supplier_id=2', status: 400 }
];

async function runTests() {
    let passed = 0;

    for (const test of tests) {
        try {
            const response = await fetch(baseURL + test.query, {
                signal: AbortSignal.timeout(5000)
            });

            const data = await response.json();

            if (response.status !== test.status) {
                throw new Error(`Expected status ${test.status}, got ${response.status}`);
            }

            if (test.status === 200) {
                if (!Array.isArray(data)) {
                    throw new Error('Expected an array');
                }

                const ids = [];

                for (const product of data) {
                    ids.push(product.id);

                    if (typeof product.price !== 'number' ||
                        typeof product.quantity !== 'number') {
                        throw new Error('Price and quantity must be numbers');
                    }
                }

                ids.sort(function (a, b) {
                    return a - b;
                });

                if (JSON.stringify(ids) !== JSON.stringify(test.ids)) {
                    throw new Error(`Expected IDs ${JSON.stringify(test.ids)}, got ${JSON.stringify(ids)}`);
                }

            } else if (!data ||
                typeof data !== 'object' ||
                Array.isArray(data) ||
                !(typeof data.message === 'string' ||
                    typeof data.error === 'string')) {

                throw new Error('Expected a JSON error message');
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