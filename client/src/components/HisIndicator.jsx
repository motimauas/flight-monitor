import React from 'react';

function HisIndicator({ his }) {
  // מוודאים שהערך נמצא בטווח התקין של מצפן (0 עד 360)
  const safeHis = Math.max(0, Math.min(360, Number(his)));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '20px' }}>
      <h3>HIS</h3>
      
      {/* מסגרת המצפן (העיגול החיצוני) */}
      <div style={{ 
        position: 'relative', 
        width: '200px', 
        height: '200px', 
        border: '2px solid black', 
        borderRadius: '50%',
        backgroundColor: '#f8f9fa',
        overflow: 'hidden'
      }}>
        
        {/* העיגול הפנימי שמכיל את המספרים - הוא זה שיסתובב */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `rotate(${-safeHis}deg)`, // מסובב את המספרים נגד כיוון השעון כדי שהכיוון הנכון יהיה למעלה
          transition: 'transform 0.5s ease-out' // נותן אפקט סיבוב ריאליסטי ויפה
        }}>
          {/* מיקום המספרים על העיגול */}
          <span style={{ position: 'absolute', top: '10px', left: '50%', transform: 'translateX(-50%)', fontWeight: 'bold' }}>0</span>
          <span style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', fontWeight: 'bold' }}>90</span>
          <span style={{ position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)', fontWeight: 'bold' }}>180</span>
          <span style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', fontWeight: 'bold' }}>270</span>
        </div>

        {/* החץ המרכזי והקבוע שמצביע כלפי מעלה (לפי הדרישה) */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '2px',
          height: '100px', // אורך הקו של החץ
          backgroundColor: 'black'
        }}>
          {/* ראש החץ הכתום */}
          <div style={{
            position: 'absolute',
            top: '-10px',
            left: '-6px',
            width: '0', 
            height: '0', 
            borderLeft: '7px solid transparent',
            borderRight: '7px solid transparent',
            borderBottom: '12px solid orange'
          }}></div>
        </div>
        
      </div>

      <p style={{ marginTop: '20px', fontWeight: 'bold' }}>{`{ערך: ${safeHis}}`}</p>
    </div>
  );
}

export default HisIndicator;