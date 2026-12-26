/*
  Warnings:

  - Added the required column `passengerName` to the `BookingSeat` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "BookingSeat" ADD COLUMN     "boardedAt" TIMESTAMP(3),
ADD COLUMN     "passengerName" TEXT NOT NULL;
