import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from '../components/layout/Container';
import NicSearchBar from '../components/ops/NicSearchBar';
import AppointmentsTable from '../components/ops/AppointmentsTable';
import Alert from '../components/common/Alert';
import Loader from '../components/common/Loader';
import { getAppointmentsByNIC } from '../services/appointments';
import type { Appointment } from '../types/appointments';
import { isAuthenticated } from '../utils/storage';
import axios from 'axios';
import './OpsDashboardPage.css';
import { useEffect } from 'react';

const OpsDashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [searchedNic, setSearchedNic] = useState('');

    useEffect(() => {
        if (!isAuthenticated()) {
            navigate('/login');
        }
    }, [navigate]);

    const handleSearch = async (nic: string) => {
        setLoading(true);
        setError('');
        setAppointments([]);
        setSearchedNic(nic);

        try {
            const data = await getAppointmentsByNIC(nic);
            setAppointments(data);

            if (data.length === 0) {
                setError(`No se encontraron citas para el NIC: ${nic}`);
            }
        } catch (err: unknown) {
            console.error('Error al buscar citas:', err);
            let message = 'Error al buscar citas. Intenta nuevamente.';
            if (axios.isAxiosError(err)) {
                message = err.response?.data?.message || message;
            }
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    const handleRefresh = () => {
        if (searchedNic) {
            handleSearch(searchedNic);
        }
    };

    return (
        <div className="ops-dashboard-page">
            <Container>
                <div className="ops-header">
                    <h1 className="ops-title">Panel de Operaciones</h1>
                    <p className="ops-subtitle">Gestión de Citas Técnicas</p>
                </div>

                <NicSearchBar onSearch={handleSearch} loading={loading} />

                {error && <Alert type="info" message={error} onClose={() => setError('')} />}

                {loading && <Loader message="Buscando citas..." />}

                {!loading && appointments.length > 0 && (
                    <AppointmentsTable appointments={appointments} onRefresh={handleRefresh} />
                )}
            </Container>
        </div>
    );
};

export default OpsDashboardPage;
