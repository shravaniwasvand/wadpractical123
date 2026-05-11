// Import express module
const express = require("express");

// Import path module
const path = require("path");

// Create express application
const app = express();

// Define port number
const PORT = 3000;

// Serve static files from public folder
app.use(express.static(path.join(__dirname, "public")));

// Start server
app.listen(PORT, function () {
    console.log("Server is running on http://localhost:" + PORT);
});