import React from 'react';
import './TimeSlotSelector.css';
import { TimeSlot } from '../../types/appointments';

interface TimeSlotSelectorProps {
    value: TimeSlot | '';
    onChange: (slot: TimeSlot) => void;
    error?: string;
}

const TimeSlotSelector: React.FC<TimeSlotSelectorProps> = ({ value, onChange, error }) => {
    return (
        <div className="timeslot-container">
            <label className="timeslot-label">
                Franja horaria <span className="timeslot-required">*</span>
            </label>
            <div className="timeslot-options">
                <div
                    className={`timeslot-option ${value === TimeSlot.AM ? 'timeslot-option--active' : ''}`}
                    onClick={() => onChange(TimeSlot.AM)}
                >
                    <div className="timeslot-icon">☀️</div>
                    <div className="timeslot-text">
                        <div className="timeslot-time">Mañana</div>
                        <div className="timeslot-hours">8:00 AM - 12:00 PM</div>
                    </div>
                </div>
                <div
                    className={`timeslot-option ${value === TimeSlot.PM ? 'timeslot-option--active' : ''}`}
                    onClick={() => onChange(TimeSlot.PM)}
                >
                    <div className="timeslot-icon">🌙</div>
                    <div className="timeslot-text">
                        <div className="timeslot-time">Tarde</div>
                        <div className="timeslot-hours">1:00 PM - 5:00 PM</div>
                    </div>
                </div>
            </div>
            {error && <span className="timeslot-error-message">{error}</span>}
        </div>
    );
};

export default TimeSlotSelector;
