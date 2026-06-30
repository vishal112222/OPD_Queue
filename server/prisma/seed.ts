import { PrismaClient, UserRole } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

dotenv.config();

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const departments = [
    { name: "Dental", code: "DENTAL" },
    { name: "Orthopedic", code: "ORTHOPEDIC" },
    { name: "ENT", code: "ENT" },
    { name: "Ophthalmology", code: "OPHTHALMOLOGY" },
    { name: "General Medicine", code: "GENERAL" },
  ];

  for (const dept of departments) {
    await prisma.department.upsert({
      where: { code: dept.code },
      create: dept,
      update: { name: dept.name, isActive: true },
    });
  }

  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? "admin@hospital.local";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? "Admin@123";

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        name: "Super Admin",
        email: adminEmail,
        passwordHash: await bcrypt.hash(adminPassword, 10),
        role: UserRole.SUPER_ADMIN,
        isActive: true,
      },
    });
    console.log(`Created SUPER_ADMIN: ${adminEmail}`);
  }

  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
