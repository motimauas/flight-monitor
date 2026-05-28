import React from 'react';

// הקומפוננטה מקבלת את הערך 'altitude' בתור פרמטר (Prop) מהקובץ הראשי
function AltitudeIndicator({ altitude }) {
  // בדיקת בטיחות: מוודאים שהערך לא יחרוג מהסקאלה שלנו (0 עד 3000)
  const safeAltitude = Math.max(0, Math.min(3000, Number(altitude)));
  
  // החישוב המתמטי - כמה אחוזים הגובה הנוכחי מהווה מתוך ה-3000
  const percentage = (safeAltitude / 3000) * 100;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '20px' }}>
      <h3>Altitude</h3>
      
      {/* המסגרת של המחוון */}
      <div style={{ 
        position: 'relative', 
        height: '300px', 
        width: '60px', 
        border: '2px solid black',
        backgroundColor: '#f8f9fa'
      }}>
        {/* סקאלת המספרים מחוץ למלבן בשביל הנראות */}
        <div style={{ position: 'absolute', top: '0', right: '-45px' }}>3000</div>
        <div style={{ position: 'absolute', top: '50%', right: '-45px', transform: 'translateY(-50%)' }}>1500</div>
        <div style={{ position: 'absolute', bottom: '0', right: '-25px' }}>0</div>

        {/* הקו/חץ שזז על פי האחוז שחישבנו */}
        <div style={{
          position: 'absolute',
          bottom: `${percentage}%`, // הזרקת האחוז לתוך ה-CSS
          left: '-15px',
          width: '90px', // אורך הקו שחוצה את המלבן
          height: '2px',
          backgroundColor: 'blue',
          transition: 'bottom 0.5s ease-in-out' // נותן אפקט של תנועה חלקה כשהערך משתנה
        }}>
          {/* עיצוב של משולש קטן בצד שמדמה את ראש החץ */}
          <div style={{
            position: 'absolute',
            top: '-4px',
            left: '0',
            width: '0', 
            height: '0', 
            borderTop: '5px solid transparent',
            borderBottom: '5px solid transparent',
            borderLeft: '10px solid blue'
          }}></div>
        </div>
      </div>
      
      {/* הצגת הערך המספרי מתחת למחוון */}
      <p style={{ marginTop: '30px', fontWeight: 'bold' }}>{`{ערך: ${safeAltitude}}`}</p>
    </div>
  );
}

export default AltitudeIndicator;