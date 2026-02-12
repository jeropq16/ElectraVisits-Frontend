
import apiClient from './api';
import type {
    CreateAppointmentRequest,
    Appointment,
    UpdateAppointmentStatusRequest,
    UpdateAppointmentStatusResponse,
} from '../types/appointments';
import axios from 'axios';
import { BASE_URL } from './api';

export const createAppointment = async (
    data: CreateAppointmentRequest
): Promise<Appointment> => {
    const response = await axios.post<Appointment>(
        `${BASE_URL}/api/appointments`,
        data
    );
    return response.data;
};

export const getAppointmentsByNIC = async (nic: string): Promise<Appointment[]> => {
    const response = await apiClient.get<Appointment[]>(`/api/appointments`, {
        params: { nic },
    });
    return response.data;
};

export const updateAppointmentStatus = async (
    appointmentId: string,
    statusData: UpdateAppointmentStatusRequest
): Promise<UpdateAppointmentStatusResponse> => {
    const response = await apiClient.patch<UpdateAppointmentStatusResponse>(
        `/api/appointments/${appointmentId}/status`,
        statusData
    );
    return response.data;
};
