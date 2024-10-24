import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

    // Insertar productos
    await prisma.product.createMany({
        data: [
            {
                prod_code: "PRD001",
                prod_name: "Wireless Headphones",
                prod_description: "Noise-cancelling wireless headphones with high-quality sound.",
                prod_url_images: ["img/audifonos.png", "img/audifonos_2.png", "img/audifonos_3.png"],
                prod_price: 99.99,
                prod_category: "Destacado",
                prod_quantity: 25,
                prod_inventory_status_id: 1, // Asumimos que INSTOCK es el ID 1
                prod_rating: 4.5,
                stripe_product_id: "prod_R2Um3pyy7QRZbC"
            },
            {
                prod_code: "PRD002",
                prod_name: "Smartphone",
                prod_description: "Latest model smartphone with a high-resolution display and fast processor.",
                prod_url_images: ["img/audifonos.png", "img/audifonos_2.png", "img/audifonos_3.png"],
                prod_price: 599.99,
                prod_category: "Mobile",
                prod_quantity: 12,
                prod_inventory_status_id: 2, // Asumimos que LOWSTOCK es el ID 2
                prod_rating: 4.7,
                stripe_product_id: "prod_R2UqGUt8CWAHjo"
            },
            {
                prod_code: "PRD003",
                prod_name: "Laptop",
                prod_description: "Powerful laptop with a sleek design and extended battery life.",
                prod_url_images: ["img/audifonos.png", "img/audifonos_2.png", "img/audifonos_3.png"],
                prod_price: 999.99,
                prod_category: "Computers",
                prod_quantity: 7,
                prod_inventory_status_id: 3, // Asumimos que OUTOFSTOCK es el ID 3
                prod_rating: 4.3,
                stripe_product_id: "prod_R2UrEOIlMW9k7c"
            },
            {
                prod_code: "PRD004",
                prod_name: "Smartwatch",
                prod_description: "Fitness-focused smartwatch with heart-rate monitoring and GPS.",
                prod_url_images: ["img/audifonos.png", "img/audifonos_2.png", "img/audifonos_3.png"],
                prod_price: 199.99,
                prod_category: "Wearables",
                prod_quantity: 40,
                prod_inventory_status_id: 1, // INSTOCK
                prod_rating: 4.6,
                stripe_product_id: "prod_R2UsgYuDLqtMaJ"
            },
            {
                prod_code: "PRD005",
                prod_name: "Gaming Mouse",
                prod_description: "Ergonomic gaming mouse with customizable buttons and RGB lighting.",
                prod_url_images: ["img/audifonos.png", "img/audifonos_2.png", "img/audifonos_3.png"],
                prod_price: 49.99,
                prod_category: "Accessories",
                prod_quantity: 60,
                prod_inventory_status_id: 1, // INSTOCK
                prod_rating: 4.8,
                stripe_product_id: "prod_R2UuJut464rpbp"
            },
            {
                prod_code: "PRD006",
                prod_name: "Bluetooth Speaker",
                prod_description: "Portable Bluetooth speaker with exceptional sound quality.",
                prod_url_images: ["img/speaker.png", "img/speaker_2.png", "img/speaker_3.png"],
                prod_price: 79.99,
                prod_category: "Audio",
                prod_quantity: 30,
                prod_inventory_status_id: 1, // INSTOCK
                prod_rating: 4.4,
                stripe_product_id: "prod_R2Uu9sQ0vYsWFS"
            },
            {
                prod_code: "PRD007",
                prod_name: "External Hard Drive",
                prod_description: "1TB external hard drive for data storage.",
                prod_url_images: ["img/hard_drive.png", "img/hard_drive_2.png", "img/hard_drive_3.png"],
                prod_price: 89.99,
                prod_category: "Storage",
                prod_quantity: 20,
                prod_inventory_status_id: 1, // INSTOCK
                prod_rating: 4.2,
                stripe_product_id: "prod_R2UvOSK9xeXfeZ"
            },
            {
                prod_code: "PRD008",
                prod_name: "4K Monitor",
                prod_description: "27-inch 4K monitor with high color accuracy.",
                prod_url_images: ["img/monitor.png", "img/monitor_2.png", "img/monitor_3.png"],
                prod_price: 299.99,
                prod_category: "Computers",
                prod_quantity: 10,
                prod_inventory_status_id: 2, // LOWSTOCK
                prod_rating: 4.6,
                stripe_product_id: "prod_R2Uv1657std9ai"
            },
            {
                prod_code: "PRD009",
                prod_name: "Wireless Charger",
                prod_description: "Fast wireless charger compatible with most smartphones.",
                prod_url_images: ["img/charger.png", "img/charger_2.png", "img/charger_3.png"],
                prod_price: 29.99,
                prod_category: "Accessories",
                prod_quantity: 50,
                prod_inventory_status_id: 1, // INSTOCK
                prod_rating: 4.5,
                stripe_product_id: "prod_R2UvYCVRWdRaCi"
            },
            {
                prod_code: "PRD010",
                prod_name: "VR Headset",
                prod_description: "Immersive virtual reality headset with motion tracking.",
                prod_url_images: ["img/vr_headset.png", "img/vr_headset_2.png", "img/vr_headset_3.png"],
                prod_price: 399.99,
                prod_category: "Gaming",
                prod_quantity: 5,
                prod_inventory_status_id: 3, // OUTOFSTOCK
                prod_rating: 4.8,
                stripe_product_id: "prod_R2UwNT5Mn32xFO"
            },
        ],
    });
    

    console.log("Datos insertados con éxito.");
}

main()
    .catch((e) => {
        console.error(e);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
