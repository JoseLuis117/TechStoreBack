export interface DriverStatus {
    name: string;
}

export interface DeliveryDriverResponse {
    id_driver: number;
    first_name: string | null;
    last_name: string | null;
    driver_email: string;
    driver_password: string; // Asegúrate de manejar esto con cuidado por razones de seguridad
    tel_number: string | null;
    driver_status_id: number;
    created_at: Date;
    updated_at: Date;
    role_id: number;
    driverStatus: DriverStatus;
}

