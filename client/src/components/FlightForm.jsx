import React, { useState } from 'react';

function FlightForm({ closeDialog }) {
    const [formData, setFormData] = useState({ altitude: '', his: '', adi: '' });

    const handleSendData = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/flight/data', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    altitude: Number(formData.altitude),
                    his: Number(formData.his),
                    adi: Number(formData.adi)
                }),
            });

            if (response.ok) {
                closeDialog();
                window.location.reload();
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <div>
            <div className="form-row">
                <div className="form-label">Altitud</div>
                <input
                    type="number"
                    className="form-input"
                    value={formData.altitude}
                    onChange={(e) => setFormData({ ...formData, altitude: e.target.value })}
                />
            </div>

            <div className="form-row">
                <div className="form-label">HIS</div>
                <input
                    type="number"
                    className="form-input"
                    value={formData.his}
                    onChange={(e) => setFormData({ ...formData, his: e.target.value })}
                />
            </div>

            <div className="form-row">
                <div className="form-label">ADI</div>
                <input
                    type="number"
                    className="form-input"
                    value={formData.adi}
                    onChange={(e) => setFormData({ ...formData, adi: e.target.value })}
                />
            </div>

            <div className="send-btn-wrapper">
                <button className="send-btn" onClick={handleSendData}>SEND</button>
            </div>
        </div>
    );
}

export default FlightForm;