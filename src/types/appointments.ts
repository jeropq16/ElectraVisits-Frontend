
export interface Customer {
    id: string;
    nic: string;
    name: string;
}

export interface CreateCustomerRequest {
    nic: string;
    name: string;
}

export const TimeSlot = {
    AM: 1,
    PM: 2
} as const;
export type TimeSlot = (typeof TimeSlot)[keyof typeof TimeSlot];

export const AppointmentStatus = {
    Confirmed: 1,
    Cancelled: 2
} as const;
export type AppointmentStatus = (typeof AppointmentStatus)[keyof typeof AppointmentStatus];

export interface CreateAppointmentRequest {
    nic: string;
    customerName: string;
    date: string; 
    timeSlot: TimeSlot;
}

export interface Appointment {
    id: string;
    customer: Customer;
    date: string;
    timeSlot: string; 
    status: string; 
}

export interface UpdateAppointmentStatusRequest {
    status: AppointmentStatus;
}

export interface UpdateAppointmentStatusResponse {
    id: string;
    status: string;
}
