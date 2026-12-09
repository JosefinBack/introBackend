-- Skapar databastabellerna och fyller dem med data.
DROP TABLE IF EXISTS product;
DROP TABLE IF EXISTS supplier;

CREATE TABLE supplier (
    id INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL
);

CREATE TABLE product (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(80) NOT NULL,
    description VARCHAR(200) NOT NULL,
    price DECIMAL(10, 2) NOT NULL, 
    quantity INT NOT NULL,
    supplier_id INT NOT NULL,

    FOREIGN KEY (supplier_id) REFERENCES supplier (id)
);

INSERT INTO supplier (id, name, email) VALUE 
    (1, 'Nordic Book Supply', 'contact@nordicbooks.example'),
    (2, 'Cozy Reading', 'contact@cozyreading.example');

INSERT INTO product (id, name, description, price, quantity, supplier_id) VALUE 
    (1, 'The Enchanted Forest', 'Fantasy novel, hardcover', 249.00, 15, 1),
    (2, 'The Midnight Library', 'Fiction novel, paperback', 129.00, 3, 1),
    (3, 'The Secret Garden','Classic novel, hardcover', 199.00, 8, 1),
    (4, 'Floral Bookmark', 'Bookmark with floral design', 39.00, 25, 2),
    (5, 'Reading Light', 'Rechargeable LED book light', 149.00, 4, 2),
    (6, 'Book Sleeve', 'Padded cotton book sleeve', 179.00, 12 , 2),
    (7, 'Reading Journal', 'Journal for tracking books', 159.00, 5, 2);