export class DeliveryDriverEntity {
    private id_driver: number;
    private first_name: string | null;
    private last_name: string | null;
    private driver_email: string;
    private driver_password: string;
    private tel_number: string | null;
    private driver_status_id: number;
    private created_at: Date;
    private updated_at: Date;
    private role_id: number;

    constructor({
        id_driver,
        driver_email,
        driver_password,
        driver_status_id,
        role_id,
        created_at,
        updated_at,
        first_name = null,
        last_name = null,
        tel_number = null,
    }: {
        id_driver: number;
        driver_email: string;
        driver_password: string;
        driver_status_id: number;
        role_id: number;
        created_at: Date;
        updated_at: Date;
        first_name?: string | null;
        last_name?: string | null;
        tel_number?: string | null;
    }) {
        this.id_driver = id_driver;
        this.driver_email = driver_email;
        this.driver_password = driver_password;
        this.driver_status_id = driver_status_id;
        this.created_at = created_at;
        this.updated_at = updated_at;
        this.first_name = first_name;
        this.last_name = last_name;
        this.tel_number = tel_number;
        this.role_id = role_id;
    }

    // Getters and Setters

    get role_id_get() {
        return this.role_id;
    }

    get id_driver_get() {
        return this.id_driver;
    }

    get first_name_get() {
        return this.first_name;
    }

    set first_name_set(value: string | null) {
        this.first_name = value;
    }

    get last_name_get() {
        return this.last_name;
    }

    set last_name_set(value: string | null) {
        this.last_name = value;
    }

    get driver_email_get() {
        return this.driver_email;
    }

    get driver_password_get() {
        return this.driver_password;
    }

    get tel_number_get() {
        return this.tel_number;
    }

    set tel_number_set(value: string | null) {
        this.tel_number = value;
    }

    get driver_status_id_get() {
        return this.driver_status_id;
    }

    get created_at_get() {
        return this.created_at;
    }

    get updated_at_get() {
        return this.updated_at;
    }

    set role_id_set(value: number) {
        this.role_id = value;
    }
}
