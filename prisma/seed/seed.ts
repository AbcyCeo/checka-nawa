import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // Ingredients
  const mozzarella = await prisma.ingredient.upsert({
    where: { name: "Mozzarella" },
    update: {},
    create: { name: "Mozzarella", unit: "grams", packSize: 1000, packCost: 120 },
  });

  const parmesan = await prisma.ingredient.upsert({
    where: { name: "Parmesan" },
    update: {},
    create: { name: "Parmesan", unit: "grams", packSize: 1000, packCost: 180 },
  });

  const dough = await prisma.ingredient.upsert({
    where: { name: "Dough Ball" },
    update: {},
    create: { name: "Dough Ball", unit: "grams", packSize: 250, packCost: 8 },
  });

  // Product
  const napoli = await prisma.product.upsert({
    where: { name: "Napoli Margherita" },
    update: {},
    create: { name: "Napoli Margherita", price: 85 },
  });

  // Recipe (Napoli Margherita: 100g Mozzarella, 5g Parmesan, 250g Dough Ball)
  await prisma.recipe.createMany({
    data: [
      { productId: napoli.id, ingredientId: mozzarella.id, quantity: 100 },
      { productId: napoli.id, ingredientId: parmesan.id, quantity: 5 },
      { productId: napoli.id, ingredientId: dough.id, quantity: 250 },
    ],
    skipDuplicates: true,
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
