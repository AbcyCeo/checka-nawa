"use client";

import { useEffect, useState } from "react";
import AddIngredient from "./AddIngredient";

type Ingredient = {
  id: number;
  name: string;
  unit: string;
  packSize: number;
  packCost: number;
  createdAt: string;
};

export default function IngredientsPage() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);

  const loadData = () => {
    fetch("/api/ingredients")
      .then((res) => res.json())
      .then(setIngredients);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Ingredients</h1>
      <AddIngredient onAdd={loadData} />
      <table className="min-w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Unit</th>
            <th className="border px-4 py-2">Pack Size</th>
            <th className="border px-4 py-2">Pack Cost</th>
          </tr>
        </thead>
        <tbody>
          {ingredients.map((i) => (
            <tr key={i.id}>
              <td className="border px-4 py-2">{i.name}</td>
              <td className="border px-4 py-2">{i.unit}</td>
              <td className="border px-4 py-2">{i.packSize}</td>
              <td className="border px-4 py-2">N${i.packCost}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
