import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const ingredients = await prisma.ingredient.findMany();
  return NextResponse.json(ingredients);
}

export async function POST(req: Request) {
  const data = await req.json();
  const ingredient = await prisma.ingredient.create({ data });
  return NextResponse.json(ingredient);
}
