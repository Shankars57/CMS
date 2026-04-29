import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { sampleProducts } from "../data/products";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Password123!", 10);

  const user = await prisma.user.upsert({
    where: { email: "test.user@example.com" },
    update: { passwordHash, name: "Test User" },
    create: {
      email: "test.user@example.com",
      passwordHash,
      name: "Test User"
    }
  });

  await prisma.cart.upsert({
    where: { id: "seed-cart-test-user" },
    update: { userId: user.id },
    create: { id: "seed-cart-test-user", userId: user.id }
  });

  for (const product of sampleProducts) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: product,
      create: product
    });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
