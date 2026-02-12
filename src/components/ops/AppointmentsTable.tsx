import React, { useState } from 'react';
import type { Appointment } from '../../types/appointments';
import StatusBadge from './StatusBadge';
import Button from '../common/Button';
import UpdateStatusModal from './UpdateStatusModal';
import './AppointmentsTable.css';

interface AppointmentsTableProps {
    appointments: Appointment[];
    onRefresh: () => void;
}

const AppointmentsTable: React.FC<AppointmentsTableProps> = ({ appointments, onRefresh }) => {
    const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

    const handleOpenModal = (appointment: Appointment) => {
        setSelectedAppointment(appointment);
    };

    const handleCloseModal = () => {
        setSelectedAppointment(null);
    };

    const handleSuccess = () => {
        onRefresh();
    };

    if (appointments.length === 0) {
        return (
            <div className="appointments-empty">
                <p className="appointments-empty-text">No se encontraron citas para este NIC</p>
            </div>
        );
    }

    return (
        <>
            <div className="appointments-table-container">
                <table className="appointments-table">
                    <thead>
                        <tr>
                            <th>Cliente</th>
                            <th>Fecha</th>
                            <th>Franja</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((appointment) => {
                            const isConfirmed = appointment.status.toLowerCase() === 'confirmed';
                            return (
                                <tr key={appointment.id}>
                                    <td className="appointments-table-customer" data-label="Cliente">
                                        <div className="customer-info">
                                            <div className="customer-name">{appointment.customer.name}</div>
                                            <div className="customer-nic">NIC: {appointment.customer.nic}</div>
                                        </div>
                                    </td>
                                    <td data-label="Fecha">{new Date(appointment.date).toLocaleDateString('es-ES')}</td>
                                    <td data-label="Franja">{appointment.timeSlot}</td>
                                    <td data-label="Estado">
                                        <StatusBadge status={appointment.status} />
                                    </td>
                                    <td data-label="Acciones">
                                        <Button
                                            variant={isConfirmed ? 'danger' : 'primary'}
                                            onClick={() => handleOpenModal(appointment)}
                                            fullWidth
                                        >
                                            {isConfirmed ? 'Cancelar' : 'Confirmar'}
                                        </Button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {selectedAppointment && (
                <UpdateStatusModal
                    appointment={selectedAppointment}
                    onClose={handleCloseModal}
                    onSuccess={handleSuccess}
                />
            )}
        </>
    );
};

export default AppointmentsTable;
