import React, { useState } from 'react';
import TextInput from '../common/TextInput';
import TimeSlotSelector from './TimeSlotSelector';
import Button from '../common/Button';
import Alert from '../common/Alert';
import Loader from '../common/Loader';
import ScheduleResultCard from './ScheduleResultCard';
import { createAppointment } from '../../services/appointments';
import type { CreateAppointmentRequest, Appointment, TimeSlot } from '../../types/appointments';
import { isValidNIC, isRequired, isValidDate } from '../../utils/validators';
import axios from 'axios';
import './ScheduleForm.css';

const ScheduleForm: React.FC = () => {
    const [nic, setNic] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [date, setDate] = useState('');
    const [timeSlot, setTimeSlot] = useState<TimeSlot | ''>('');

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successAppointment, setSuccessAppointment] = useState<Appointment | null>(null);

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!isValidNIC(nic)) {
            newErrors.nic = 'El NIC es requerido (mínimo 3 caracteres)';
        }

        if (!isRequired(customerName)) {
            newErrors.customerName = 'El nombre es requerido';
        }

        if (!isValidDate(date)) {
            newErrors.date = 'Selecciona una fecha válida (no puede ser pasada)';
        }

        if (!timeSlot) {
            newErrors.timeSlot = 'Selecciona una franja horaria';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessAppointment(null);

        if (!validate()) {
            return;
        }

        setLoading(true);

        try {
            const requestData: CreateAppointmentRequest = {
                nic,
                customerName,
                date,
                timeSlot: timeSlot as TimeSlot,
            };

            const appointment = await createAppointment(requestData);
            setSuccessAppointment(appointment);

            setNic('');
            setCustomerName('');
            setDate('');
            setTimeSlot('');
            setErrors({});
        } catch (error: unknown) {
            console.error('Error al crear cita:', error);
            let message = 'Error al agendar la cita. Intenta nuevamente.';
            if (axios.isAxiosError(error)) {
                message = error.response?.data?.message || message;
            }
            setErrorMessage(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="schedule-form-container">
            <div className="schedule-form-card">
                <div className="schedule-form-header">
                    <h2 className="schedule-form-title">Agenda tu visita técnica</h2>
                    <p className="schedule-form-subtitle">
                        Completa el formulario para agendar una visita de nuestro equipo técnico
                    </p>
                </div>

                {errorMessage && (
                    <Alert type="error" message={errorMessage} onClose={() => setErrorMessage('')} />
                )}

                <form onSubmit={handleSubmit} className="schedule-form">
                    <TextInput
                        label="NIC (Número de Identificación del Cliente)"
                        value={nic}
                        onChange={setNic}
                        placeholder="Ej: 123456"
                        error={errors.nic}
                        required
                    />

                    <TextInput
                        label="Nombre completo"
                        value={customerName}
                        onChange={setCustomerName}
                        placeholder="Ej: Jerónimo Parra"
                        error={errors.customerName}
                        required
                    />

                    <TextInput
                        label="Fecha de visita"
                        type="date"
                        value={date}
                        onChange={setDate}
                        error={errors.date}
                        required
                    />

                    <TimeSlotSelector
                        value={timeSlot}
                        onChange={setTimeSlot}
                        error={errors.timeSlot}
                    />

                    <Button type="submit" variant="primary" fullWidth disabled={loading}>
                        {loading ? 'Agendando...' : 'Confirmar cita'}
                    </Button>
                </form>

                {loading && <Loader message="Agendando tu cita..." />}
            </div>

            {successAppointment && <ScheduleResultCard appointment={successAppointment} />}
        </div>
    );
};

export default ScheduleForm;
