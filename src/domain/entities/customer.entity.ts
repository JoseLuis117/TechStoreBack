export class CustomerEntity {
    private idCustomer: number;
    private firstName: string | null;
    private lastName: string | null;
    private customerEmail: string;
    private deliveryAddress: string | null;
    private userStatusId: number;
    private customerPassword: string;
    private telNumber: string | null;
    private verify: boolean;
    private createdAt: Date;
    private updatedAt: Date;
    private roleId: number;
    
    constructor({
        id_customer,
        customer_email,
        user_status_id,
        customer_password,
        verify,
        created_at,
        updated_at,
        first_name = null,
        last_name = null,
        delivery_address = null,
        tel_number = null,
        role_id
    }: {
        id_customer: number;
        customer_email: string;
        user_status_id: number;
        customer_password: string;
        verify: boolean;
        created_at: Date;
        updated_at: Date;
        first_name: string | null;
        last_name: string | null;
        delivery_address: string | null;
        tel_number: string | null;
        role_id: number;
    }) {
        this.idCustomer = id_customer;
        this.customerEmail = customer_email;
        this.userStatusId = user_status_id;
        this.customerPassword = customer_password;
        this.verify = verify;
        this.createdAt = created_at;
        this.updatedAt = updated_at;
        this.firstName = first_name;
        this.lastName = last_name;
        this.deliveryAddress = delivery_address;
        this.telNumber = tel_number;
        this.roleId = role_id;
    }

    // Getters and Setters

    get role_id() {
        return this.roleId;
    }

    get id_customer() {
        return this.idCustomer;
    }

    get first_name() {
        return this.firstName;
    }

    set role_id(value: number) {
        this.roleId = value;
    }

    set first_name(value: string | null) {
        this.firstName = value;
    }

    get last_name() {
        return this.lastName;
    }

    set last_name(value: string | null) {
        this.lastName = value;
    }

    get customer_email() {
        return this.customerEmail;
    }

    get delivery_address() {
        return this.deliveryAddress;
    }

    set delivery_address(value: string | null) {
        this.deliveryAddress = value;
    }

    get user_status_id() {
        return this.userStatusId;
    }

    get customer_password() {
        return this.customerPassword;
    }

    get tel_number() {
        return this.telNumber;
    }

    set tel_number(value: string | null) {
        this.telNumber = value;
    }

    get verify_get() {
        return this.verify;
    }

    get created_at() {
        return this.createdAt;
    }

    get updated_at() {
        return this.updatedAt;
    }
}
