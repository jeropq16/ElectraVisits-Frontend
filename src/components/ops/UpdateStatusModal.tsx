import React, { useState } from 'react';
import Button from '../common/Button';
import Alert from '../common/Alert';
import type { Appointment } from '../../types/appointments';
import { AppointmentStatus } from '../../types/appointments';
import { updateAppointmentStatus } from '../../services/appointments';
import axios from 'axios';
import './UpdateStatusModal.css';

interface UpdateStatusModalProps {
    appointment: Appointment;
    onClose: () => void;
    onSuccess: () => void;
}

const UpdateStatusModal: React.FC<UpdateStatusModalProps> = ({ appointment, onClose, onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const isConfirmed = appointment.status.toLowerCase() === 'confirmed';
    const newStatus = isConfirmed ? AppointmentStatus.Cancelled : AppointmentStatus.Confirmed;
    const actionText = isConfirmed ? 'Cancelar' : 'Confirmar';
    const actionColor = isConfirmed ? 'danger' : 'primary';

    const handleSubmit = async () => {
        setLoading(true);
        setError('');

        try {
            await updateAppointmentStatus(appointment.id, { status: newStatus });
            onSuccess();
            onClose();
        } catch (err: unknown) {
            console.error('Error al actualizar estado:', err);
            let message = 'Error al actualizar el estado de la cita';
            if (axios.isAxiosError(err)) {
                message = err.response?.data?.message || message;
            }
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3 className="modal-title">{actionText} cita</h3>
                    <button className="modal-close-btn" onClick={onClose}>
                        ×
                    </button>
                </div>

                <div className="modal-body">
                    {error && <Alert type="error" message={error} onClose={() => setError('')} />}

                    <p className="modal-text">
                        ¿Estás seguro que deseas <strong>{actionText.toLowerCase()}</strong> la cita con los siguientes datos?
                    </p>

                    <div className="modal-details">
                        <div className="modal-detail-row">
                            <span className="modal-detail-label">Cliente:</span>
                            <span className="modal-detail-value">{appointment.customer.name}</span>
                        </div>
                        <div className="modal-detail-row">
                            <span className="modal-detail-label">NIC:</span>
                            <span className="modal-detail-value">{appointment.customer.nic}</span>
                        </div>
                        <div className="modal-detail-row">
                            <span className="modal-detail-label">Fecha:</span>
                            <span className="modal-detail-value">
                                {new Date(appointment.date).toLocaleDateString('es-ES')}
                            </span>
                        </div>
                        <div className="modal-detail-row">
                            <span className="modal-detail-label">Franja:</span>
                            <span className="modal-detail-value">{appointment.timeSlot}</span>
                        </div>
                    </div>
                </div>

                <div className="modal-footer">
                    <Button variant="secondary" onClick={onClose} disabled={loading}>
                        Cancelar
                    </Button>
                    <Button variant={actionColor} onClick={handleSubmit} disabled={loading}>
                        {loading ? 'Procesando...' : `${actionText} cita`}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default UpdateStatusModal;
