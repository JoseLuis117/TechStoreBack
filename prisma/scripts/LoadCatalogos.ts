import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
async function main(){
    //Inserta los roles
    await prisma.roles.createMany({
        data: [
            { name: "Admin" },
            { name: "Driver" },
            { name: "Customer" }
        ]
    });

    // Insertar estados de los conductores
    await prisma.driverStatus.createMany({
        data: [
            { name: "Available" },
            { name: "Delivering" },
            { name: "Inactive" },
            { name: "Suspended" },
        ],
    });

    // Insertar estados de los productos
    await prisma.productStatus.createMany({
        data: [
            { name: "In stock" },
            { name: "Low stock" },
            { name: "Out of stock" },
        ],
    });

    // Insertar estados de los usuarios
    await prisma.userStatus.createMany({
        data: [
            { name: "Available" },
            { name: "Suspended" },
        ],
    });
}

main()
    .catch((e) => {
        console.error(e);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });