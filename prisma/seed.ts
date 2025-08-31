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
  const pepperoni = await prisma.ingredient.upsert({
    where: { name: "Pepperoni" },
    update: {},
    create: { name: "Pepperoni", unit: "grams", packSize: 1000, packCost: 150 },
  });
  const beef = await prisma.ingredient.upsert({
    where: { name: "Beef" },
    update: {},
    create: { name: "Beef", unit: "grams", packSize: 1000, packCost: 140 },
  });
  const chicken = await prisma.ingredient.upsert({
    where: { name: "Chicken" },
    update: {},
    create: { name: "Chicken", unit: "grams", packSize: 1000, packCost: 110 },
  });

  // Products
  const napoli = await prisma.product.upsert({
    where: { name: "Napoli Margherita" },
    update: {},
    create: { name: "Napoli Margherita", price: 85 },
  });
  const pepperoniPizza = await prisma.product.upsert({
    where: { name: "New York Pepperoni" },
    update: {},
    create: { name: "New York Pepperoni", price: 95 },
  });
  const trio = await prisma.product.upsert({
    where: { name: "Rome Trio di Carne" },
    update: {},
    create: { name: "Rome Trio di Carne", price: 110 },
  });

  // Recipes
  await prisma.recipe.createMany({
    data: [
      // Napoli
      { productId: napoli.id, ingredientId: mozzarella.id, quantity: 100 },
      { productId: napoli.id, ingredientId: parmesan.id, quantity: 5 },
      { productId: napoli.id, ingredientId: dough.id, quantity: 250 },

      // Pepperoni
      { productId: pepperoniPizza.id, ingredientId: mozzarella.id, quantity: 80 },
      { productId: pepperoniPizza.id, ingredientId: pepperoni.id, quantity: 70 },
      { productId: pepperoniPizza.id, ingredientId: dough.id, quantity: 250 },

      // Trio di Carne
      { productId: trio.id, ingredientId: mozzarella.id, quantity: 90 },
      { productId: trio.id, ingredientId: beef.id, quantity: 60 },
      { productId: trio.id, ingredientId: chicken.id, quantity: 60 },
      { productId: trio.id, ingredientId: dough.id, quantity: 250 },
    ],
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
