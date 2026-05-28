import React from 'react';

function AdiIndicator({ adi }) {
  // מוודאים שהערך תקין ונמצא בין 0 ל-100 לפי הדרישות
  const safeAdi = Math.max(0, Math.min(100, Number(adi)));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '20px' }}>
      <h3>ADI</h3>
      
      {/* מסגרת העיגול של זווית האופק */}
      <div style={{ 
        position: 'relative', 
        width: '200px', 
        height: '200px', 
        border: '2px solid black', 
        borderRadius: '50%',
        overflow: 'hidden',
        // הפטנט שלנו: מעבר צבעים חד שזז לפי אחוז ה-ADI
        background: `linear-gradient(to bottom, #1E90FF ${safeAdi}%, #32CD32 ${safeAdi}%)`,
        transition: 'background 0.5s ease-in-out' // משנה את הצבעים בצורה חלקה
      }}>
        
        {/* קו עזר קבוע באמצע שמדמה את כנפי המטוס */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '120px',
          height: '4px',
          backgroundColor: 'black',
          borderRadius: '2px'
        }}></div>

      </div>

      <p style={{ marginTop: '20px', fontWeight: 'bold' }}>{`{ערך: ${safeAdi}}`}</p>
    </div>
  );
}

export default AdiIndicator;