const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const studentRoutes = require('./routes/students');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/students', studentRoutes);

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/student-db')
  .then(() => {
    console.log('Connected to MongoDB');
    // Start server
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error('MongoDB connection error:', err));
