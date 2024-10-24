export class UserStatusEntity {
    private id_user_status: number; // Guion bajo eliminado del atributo privado
    private name: string;

    constructor(id_user_status: number, name: string) {
        this.id_user_status = id_user_status;
        this.name = name;
    }

    // Getters and Setters
    get id_user_status_get() {
        return this.id_user_status; // Mantiene el guion bajo en el getter
    }

    get name_get() {
        return this.name;
    }

    set name_set(value: string) {
        this.name = value;
    }
}
