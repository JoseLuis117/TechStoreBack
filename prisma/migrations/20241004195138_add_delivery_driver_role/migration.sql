/*
  Warnings:

  - Added the required column `role_id` to the `DeliveryDriver` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "DeliveryDriver" ADD COLUMN     "role_id" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "DeliveryDriver" ADD CONSTRAINT "DeliveryDriver_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "Roles"("id_role") ON DELETE RESTRICT ON UPDATE CASCADE;
