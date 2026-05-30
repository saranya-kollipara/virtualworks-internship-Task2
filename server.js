const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Handle the POST request from the form
app.post('/create-profile', (req, res) => {
    const { name, bio, imageUrl } = req.body;

    // In a real app, you'd save this to a database here
    res.json({
        success: true,
        profile: { name, bio, imageUrl }
    });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
