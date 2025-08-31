"use client";

import { useState } from "react";

export default function AddIngredient({ onAdd }: { onAdd: () => void }) {
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("grams");
  const [packSize, setPackSize] = useState("");
  const [packCost, setPackCost] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/ingredients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        unit,
        packSize: parseFloat(packSize),
        packCost: parseFloat(packCost),
      }),
    });
    setName("");
    setPackSize("");
    setPackCost("");
    onAdd();
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 space-x-2">
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="border px-2 py-1"/>
      <input value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="Unit" className="border px-2 py-1"/>
      <input value={packSize} onChange={(e) => setPackSize(e.target.value)} placeholder="Pack Size" className="border px-2 py-1"/>
      <input value={packCost} onChange={(e) => setPackCost(e.target.value)} placeholder="Pack Cost" className="border px-2 py-1"/>
      <button type="submit" className="bg-blue-600 text-white px-3 py-1">Add</button>
    </form>
  );
}
