const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for parsing JSON bodies
app.use(express.json());

// In-memory storage for entries
let entries = [];

// Route for GET /api/entries
app.get('/api/entries', (req, res) => {
    res.json(entries);
});

// Route for GET /api/entries/:id
app.get('/api/entries/:id', (req, res) => {
    const entry = entries.find(e => e.id === req.params.id);
    if (entry) {
        res.json(entry);
    } else {
        res.status(404).send('Entry not found');
    }
});

// Route for POST /api/entries
app.post('/api/entries', (req, res) => {
    const newEntry = { id: uuidv4(), ...req.body };
    entries.push(newEntry);
    res.status(201).json(newEntry);
});

// Route for DELETE /api/entries/:id
app.delete('/api/entries/:id', (req, res) => {
    entries = entries.filter(e => e.id !== req.params.id);
    res.status(204).end();
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});