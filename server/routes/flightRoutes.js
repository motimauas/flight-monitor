const express = require('express');
const router = express.Router();
const FlightData = require('../models/FlightData'); // אנחנו מביאים את המבנה שיצרנו

// נתיב לקליטת נתונים חדשים ושמירתם במונגו (בקשת POST)
router.post('/data', async (req, res) => {
  try {
    // השרת מקבל את שלושת הערכים מתוך גוף הבקשה שהריאקט ישלח
    const { altitude, his, adi } = req.body;

    // אנחנו יוצרים רשומה חדשה לפי הסכמה שלנו
    const newData = new FlightData({
      altitude,
      his,
      adi
    });

    // שומרים את הנתונים במסד הנתונים
    await newData.save();
    
    // מחזירים תשובה שהכל עבר בהצלחה
    res.status(201).json({ message: "Data saved successfully", data: newData });
  } catch (error) {
    // במידה ויש שגיאה (למשל נשלח מספר גדול מדי), נחזיר שגיאה ללקוח
    res.status(400).json({ message: "Error saving data", error: error.message });
  }
});

// נתיב לשליפת הנתון האחרון שהוזן כדי להציג במחוונים (בקשת GET)
router.get('/data/latest', async (req, res) => {
  try {
    // מחפשים את הרשומה האחרונה שנוצרה (ממוין לפי תאריך יצירה בסדר יורד)
    const latestData = await FlightData.findOne().sort({ createdAt: -1 });
    res.status(200).json(latestData);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data", error: error.message });
  }
});

module.exports = router;