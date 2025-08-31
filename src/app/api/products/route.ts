import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        recipes: {
          include: { ingredient: true },
        },
      },
    });

    // Calculate cost per product
    const result = products.map((p) => {
      const cost = p.recipes.reduce((sum, r) => {
        const unitCost = r.ingredient.packCost / r.ingredient.packSize;
        return sum + unitCost * r.quantity;
      }, 0);
      return {
        id: p.id,
        name: p.name,
        price: p.price,
        cost: Number(cost.toFixed(2)),
        margin: Number((p.price - cost).toFixed(2)),
        recipes: p.recipes.map((r) => ({
          ingredient: r.ingredient.name,
          qty: r.quantity,
          unit: r.ingredient.unit,
        })),
      };
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
