const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const collegesRoute = require('./routes/colleges');
const reviewsRoute = require('./routes/reviews');
const favoritesRoute = require('./routes/favorites');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/colleges', collegesRoute);
app.use('/api/reviews', reviewsRoute);
app.use('/api/favorites', favoritesRoute);

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.log(err));
