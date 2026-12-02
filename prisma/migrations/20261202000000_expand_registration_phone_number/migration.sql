-- Up to 15 digits plus the optional leading +; existing numbers remain unchanged.
ALTER TABLE "Registration" ALTER COLUMN "phoneNumber" TYPE VARCHAR(16);
