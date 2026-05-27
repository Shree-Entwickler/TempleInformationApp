const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db.js');

// Initialize app & connect database
const app = express();
connectDB();

// Middleware
app.use(cors());
app.use(express.json()); // Essential for parsing JSON bodies

// Routes mapping
app.use('/api/temples', require('./routes/templeRoute.js'));

// Root Status check
app.get('/', (req, res) => {
  res.send('India Temple Heritage API Layer running smoothly.');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server navigating on port ${PORT}`));