export class DriverStatusEntity {
    private id_driver_status: number;
    private name: string;

    constructor({
        id_driver_status,
        name,
    }: {
        id_driver_status: number;
        name: string;
    }) {
        this.id_driver_status = id_driver_status;
        this.name = name;
    }

    // Getters and Setters
    get id_driver_status_get() {
        return this.id_driver_status;
    }

    get name_get() {
        return this.name;
    }

    set name_set(value: string) {
        this.name = value;
    }
}
