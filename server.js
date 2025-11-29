const express = require("express");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

const dbPath = "./database.json";

// Login route
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    // Save login to JSON
    const data = JSON.parse(fs.readFileSync(dbPath));
    data.push({
        type: "login",
        username,
        password,
        date: new Date().toISOString()
    });
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

    res.redirect("/congrats");
});

// Serve congratulations page
app.get("/congrats", (req, res) => {
    res.sendFile(path.join(__dirname, "public/congrats.html"));
});

// Serve next page
app.get("/account-details", (req, res) => {
    res.sendFile(path.join(__dirname, "public/account-details.html"));
});

// Save account details
app.post("/save-details", (req, res) => {
    const { fullname, phone, bank, accountNo } = req.body;

    const data = JSON.parse(fs.readFileSync(dbPath));
    data.push({
        type: "account-details",
        fullname,
        phone,
        bank,
        accountNo,
        date: new Date().toISOString()
    });
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

    res.send("<h2>Details Saved Successfully ✔</h2>");
});

// Start server
const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server running on port " + port));