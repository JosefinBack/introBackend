# Week 05

Weekly Report – Week 5

This week I worked with REST APIs, HTTP methods and validation. My original plan was to complete both the mandatory and optional exercises, but unfortunately I have been struggling with some health issues and have fallen a little behind in my studies. I therefore decided to focus on exercises 5-10, 5-20 and 5-30.

I have worked with CRUD operations in previous courses, so the logic behind GET, POST, PUT and DELETE was familiar to me. However, it was useful to practise using these methods with curl and see how the server receives and responds to different requests. I also like the idea of keeping the requests in a curl.sh file, since it makes it easier to test the API without having to write the same commands in the terminal every time.

I found exercise 5-30 particularly useful since it focused on validation. By creating a separate function, validateFilm(), we can use the same validation for both POST and PUT instead of writing the same code in both routes. It also makes it easier to test the validation without having to start the server or connect to the database.
One thing I spent some extra time on was how to check different data types in JavaScript. For example, we can use typeof to check if a value is a string and trim() to make sure that the title does not consist of only spaces. I also learned more about Number.isInteger() and how it can be used to check if a value is a whole number. I understand the logic behind validation, but I sometimes find it difficult to remember which methods and syntax to use.

I think this week's exercises are a good preparation for Assignment 2, since much of the functionality will be similar to the film API. My plan is to start with the database and then work with the different CRUD operations, validation and error handling. I still feel that I need more practice before I am confident writing a complete REST API without instructions, but I am starting to get a better understanding of how everything works together.

TIL: Number.isInteger() checks whether a value is a whole number. A string containing a number, such as "1966", will return false, even though its content represents a whole number.

