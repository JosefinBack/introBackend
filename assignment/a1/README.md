
# Assignment 1

## Database

MariaDB version 13.0.2.

## Database setup

Run the following commands from the root of the repository.

Log in to MariaDB as student:

```bash
mariadb -u student -p
```

Create the database:

```sql
CREATE DATABASE a1;
```

Exit MariaDB:

```sql
EXIT;
```

Load the tables and data into the database:

```bash
mariadb -u student -p a1 < assignment/a1/db/create.sql
```

## Running the application

Start the Express server:

```bash
npm run a1
```

Start the terminal program (CLI):

```bash
npm run a1:cli
```

