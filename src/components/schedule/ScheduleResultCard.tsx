import React from 'react';
import './ScheduleResultCard.css';
import type { Appointment } from '../../types/appointments';

interface ScheduleResultCardProps {
    appointment: Appointment;
}

const ScheduleResultCard: React.FC<ScheduleResultCardProps> = ({ appointment }) => {
    return (
        <div className="result-card">
            <div className="result-header">
                <div className="result-icon">✅</div>
                <h3 className="result-title">¡Cita agendada exitosamente!</h3>
            </div>

            <div className="result-details">
                <div className="result-row">
                    <span className="result-label">NIC:</span>
                    <span className="result-value">{appointment.customer.nic}</span>
                </div>
                <div className="result-row">
                    <span className="result-label">Cliente:</span>
                    <span className="result-value">{appointment.customer.name}</span>
                </div>
                <div className="result-row">
                    <span className="result-label">Fecha:</span>
                    <span className="result-value">{new Date(appointment.date).toLocaleDateString('es-ES')}</span>
                </div>
                <div className="result-row">
                    <span className="result-label">Franja:</span>
                    <span className="result-value">{appointment.timeSlot}</span>
                </div>
                <div className="result-row">
                    <span className="result-label">Estado:</span>
                    <span className="result-badge result-badge--confirmed">{appointment.status}</span>
                </div>
            </div>

            <div className="result-footer">
                <p className="result-note">
                    Recibirás una confirmación por email. Un técnico te visitará en la fecha y franja horaria seleccionada.
                </p>
            </div>
        </div>
    );
};

export default ScheduleResultCard;
