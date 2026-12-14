## Reflection

My previous knowledge of databases and SQL helped me a lot during this assignment, especially when creating the tables, understanding the relationship between them and writing SQL queries. It took me several weeks to understand table relationships during my previous database course, so I am glad that I already had this knowledge.

I like working with Express and routes because they make it easy to create different endpoints for the API. However, I still find it a little difficult to know which code belongs in `routes.js` and which belongs in modules such as `product.js`. The CLI was the most challenging part of the assignment. It was something completely new to me, and although I understood the purpose of it, I struggled with understanding the code and getting the syntax right.

One thing I will take with me into future projects is how to divide my code into different modules. I have a tendency to put too much code into one function or keep all my functions in the same file. I have become better at writing smaller functions with a single purpose, but I also want to become better at organising them into separate modules.

I am happy with how I approached the assignment. I started early and followed the different parts of the assignment description. I also used ChatGPT to help me create two automated test files, which allowed me to test my API without having to write the same commands manually every time. 

Next time, I would like to spend more time understanding the CLI and becoming more confident in how to organise my code into different modules.
_____________________________________________________________________________________________________

## Database

![Database relationship](src/database.png)
My database consists of two tables, supplier and product. Both tables have an ID as their primary key. The tables are connected through supplier_id, which is a foreign key in the product table and refers to id in the supplier table.
This creates a one-to-many relationship, meaning that one supplier can deliver multiple products but each product belongs to one supplier.

The image is located in the src folder.
_____________________________________________________________________________________________________


## SQL Injection

SQL injection is a security risk that can occur when user input is added directly to an SQL query. This can allow a user to change the original query and, for example, access or modify data that they should not have access to. To prevent this I use placeholders (`?`) in my SQL queries instead of adding the values directly to the SQL string. One example from my code in `product.js` is:

```js
const sql = 'SELECT * FROM product WHERE product.id = ?';
const result = await pool.query(sql, [id]);
```

By using a placeholder and passing the ID in a separate array, the user input is treated as a value instead of SQL code. This means that the user cannot change the structure of the SQL query through the ID. I have used this approach throughout my assignment whenever an SQL query uses values provided by the user.