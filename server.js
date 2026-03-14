const express = require('express');
const app = express();

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

let storedName = ""; // Variable to hold the user's name

// Route to display the input form
app.get('/', (req, res) => {
    res.send(`
        <form action="/submit" method="POST">
            <input type="text" name="username" placeholder="Enter your name" required>
            <button type="submit">Get Greeting</button>
        </form>
    `);
});

// Route to handle the POST request
app.post('/submit', (req, res) => {
    storedName = req.body.username; // Store the name
    res.redirect('/greeting');     // Redirect to the display page
});

// Route to display the name using a GET request
app.get('/greeting', (req, res) => {
    res.send(`<h1>Hello, ${storedName}!</h1><a href="/">Go Back</a>`);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));