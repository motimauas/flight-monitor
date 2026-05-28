const express = require("express");
const cors = require("cors");
const mongoose = require('mongoose');
require('dotenv').config(); 

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const flightRoutes = require('./routes/flightRoutes');
app.use('/api/flight', flightRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Successfully connected to MongoDB!");


    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB: ", error);
  });