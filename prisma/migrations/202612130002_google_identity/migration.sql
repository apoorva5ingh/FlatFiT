-- © 2026 Apoorva Deep Singh. All rights reserved.
ALTER TABLE "User" ADD COLUMN "googleSub" TEXT, ADD COLUMN "displayName" TEXT;
CREATE UNIQUE INDEX "User_googleSub_key" ON "User"("googleSub");
