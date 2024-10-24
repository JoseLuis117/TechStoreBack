import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
async function main(){
    // Eliminar todos los datos de las tablas
    await prisma.product.deleteMany({});
    await prisma.roles.deleteMany({});
}

main()
    .catch((e) => {
        console.error(e);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });