const mongoose = require('mongoose');

// הגדרת המבנה (Schema) של הנתונים והחוקים שלהם
const flightDataSchema = new mongoose.Schema({
  altitude: {
    type: Number,
    required: true,
    min: 0,
    max: 3000
  },
  his: {
    type: Number,
    required: true,
    min: 0,
    max: 360
  },
  adi: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  }
}, { timestamps: true }); // מוסיף אוטומטית תאריך ושעה שבהם הנתון נשמר במונגו

// מייצאים את המודל כדי שנוכל להשתמש בו בראוטים שלנו
module.exports = mongoose.model('FlightData', flightDataSchema);