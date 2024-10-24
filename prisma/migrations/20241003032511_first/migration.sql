-- CreateTable
CREATE TABLE "Customer" (
    "id_customer" SERIAL NOT NULL,
    "first_name" TEXT,
    "last_name" TEXT,
    "customer_email" TEXT NOT NULL,
    "delivery_address" TEXT,
    "user_status_id" INTEGER NOT NULL,
    "customer_password" TEXT NOT NULL,
    "tel_number" TEXT,
    "verify" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Customer_pkey" PRIMARY KEY ("id_customer")
);

-- CreateTable
CREATE TABLE "UserStatus" (
    "id_user_status" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "UserStatus_pkey" PRIMARY KEY ("id_user_status")
);

-- CreateTable
CREATE TABLE "Order" (
    "id_order" SERIAL NOT NULL,
    "delivery_address" TEXT NOT NULL,
    "total_amount" DOUBLE PRECISION NOT NULL,
    "customer_id" INTEGER NOT NULL,
    "order_status_id" INTEGER NOT NULL,
    "delivery_driver_id" INTEGER,
    "payment_status" TEXT NOT NULL,
    "estimated_delivery_time" TIMESTAMP(3),
    "actual_delivery_time" TIMESTAMP(3),
    "tracking_code" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id_order")
);

-- CreateTable
CREATE TABLE "OrderStatus" (
    "id_order_status" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "OrderStatus_pkey" PRIMARY KEY ("id_order_status")
);

-- CreateTable
CREATE TABLE "OrderDetails" (
    "product_id" INTEGER NOT NULL,
    "order_id" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE "Product" (
    "id_product" SERIAL NOT NULL,
    "prod_code" TEXT NOT NULL,
    "prod_name" TEXT NOT NULL,
    "prod_description" TEXT NOT NULL,
    "prod_url_images" TEXT[],
    "prod_price" DOUBLE PRECISION NOT NULL,
    "prod_category" TEXT NOT NULL,
    "prod_quantity" INTEGER NOT NULL,
    "prod_rating" DOUBLE PRECISION,
    "prod_inventory_status_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id_product")
);

-- CreateTable
CREATE TABLE "ProductStatus" (
    "id_product_status" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "ProductStatus_pkey" PRIMARY KEY ("id_product_status")
);

-- CreateTable
CREATE TABLE "DeliveryDriver" (
    "id_driver" SERIAL NOT NULL,
    "first_name" TEXT,
    "last_name" TEXT,
    "driver_email" TEXT NOT NULL,
    "driver_password" TEXT NOT NULL,
    "tel_number" TEXT,
    "driver_status_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DeliveryDriver_pkey" PRIMARY KEY ("id_driver")
);

-- CreateTable
CREATE TABLE "DriverStatus" (
    "id_driver_status" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "DriverStatus_pkey" PRIMARY KEY ("id_driver_status")
);

-- CreateIndex
CREATE UNIQUE INDEX "Customer_customer_email_key" ON "Customer"("customer_email");

-- CreateIndex
CREATE UNIQUE INDEX "OrderDetails_product_id_order_id_key" ON "OrderDetails"("product_id", "order_id");

-- CreateIndex
CREATE UNIQUE INDEX "Product_prod_code_key" ON "Product"("prod_code");

-- CreateIndex
CREATE UNIQUE INDEX "DeliveryDriver_driver_email_key" ON "DeliveryDriver"("driver_email");

-- AddForeignKey
ALTER TABLE "Customer" ADD CONSTRAINT "Customer_user_status_id_fkey" FOREIGN KEY ("user_status_id") REFERENCES "UserStatus"("id_user_status") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_customer_id_fkey" FOREIGN KEY ("customer_id") REFERENCES "Customer"("id_customer") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_order_status_id_fkey" FOREIGN KEY ("order_status_id") REFERENCES "OrderStatus"("id_order_status") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_delivery_driver_id_fkey" FOREIGN KEY ("delivery_driver_id") REFERENCES "DeliveryDriver"("id_driver") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderDetails" ADD CONSTRAINT "OrderDetails_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "Order"("id_order") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderDetails" ADD CONSTRAINT "OrderDetails_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "Product"("id_product") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_prod_inventory_status_id_fkey" FOREIGN KEY ("prod_inventory_status_id") REFERENCES "ProductStatus"("id_product_status") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DeliveryDriver" ADD CONSTRAINT "DeliveryDriver_driver_status_id_fkey" FOREIGN KEY ("driver_status_id") REFERENCES "DriverStatus"("id_driver_status") ON DELETE RESTRICT ON UPDATE CASCADE;
