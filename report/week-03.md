# Week 03

This week we worked with databases, asynchronous code and how to connect a database to a Node.js application. Since I have studied databases before, much of the SQL was familiar to me. Understanding the logic was not particularly difficult, but writing the code correctly was more challenging.
Exercise 3-05 – MariaDB
I installed MariaDB 13.0 on my Windows computer. At first, I was a bit confused because I could not find an application to open after the installation. That’s how I learned that MariaDB runs as a service in the background. When I tried to log in through PowerShell, the terminal did not recognize the MariaDB command. I solved this problem by adding the MariaDB bin folder to the Windows PATH environment variable. After that, I was able to log in as root using the command mariadb -u root -p.

Working with primary and foreign keys was a good way to refresh my memory. The foreign key prevented us from adding a film with a director that did not exist. I also like the idea of using a create.sql file, since it makes it easy to recreate the tables and their original data.
We also worked with asynchronous code. In callback.js, line 2 was printed before line 3 because the program continued running while waiting for the asynchronous operation to finish. If we forget to use await when calling an asynchronous function, we get a Promise instead of the actual result.

I found the exercise about placeholders interesting. It showed how user input can become part of an SQL query and how using placeholders helps prevent SQL injection. Just like last week, we separated our code into different modules. Keeping the SQL code in its own module makes it more organized and easier to reuse.

I still find the connection between Node.js and the database challenging, and I sometimes get confused about which syntax to use, especially when working with tests. Just like last week, I do not think I would have been able to complete the exercises without the code and examples provided. My most important insight this week is probably how JavaScript and SQL can work together in a backend application. Even though I understand much of the logic behind the code, I still need more practice before I feel confident writing it on my own.

