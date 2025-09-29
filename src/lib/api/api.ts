export interface Item {
    id?: number;
    name: string;
    description?: string;
  }
  
  const BASE_URL = "http://localhost:8000"; // FastAPIが動いているURL
  
  // Item一覧取得
  export const getItems = async (): Promise<Item[]> => {
    const res = await fetch(`${BASE_URL}/items/`);
    if (!res.ok) throw new Error("Failed to fetch items");
    return res.json();
  };
  
  // Item作成
  export const createItem = async (item: Omit<Item, "id">): Promise<Item> => {
    const res = await fetch(`${BASE_URL}/items/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    if (!res.ok) throw new Error("Failed to create item");
    return res.json();
  };
  