"use client";

import { useEffect, useState } from "react";
import { getItems, createItem, Item } from "@/lib/api/api";

export default function ItemList() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // 初回ロード時に一覧取得
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const data = await getItems();
      setItems(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    try {
      await createItem({ name, description });
      setName("");
      setDescription("");
      fetchItems(); // 再読み込み
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Item List</h1>

      <form onSubmit={handleSubmit} className="my-4">
        <input
          type="text"
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-1 mr-2"
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-1 mr-2"
        />
        <button type="submit" className="bg-blue-500 text-white px-3 py-1">
          Add
        </button>
      </form>

      <ul className="list-disc pl-6">
        {items.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong> - {item.description}
          </li>
        ))}
      </ul>
    </div>
  );
}
