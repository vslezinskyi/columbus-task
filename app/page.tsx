import { ApiResponse } from "@/app/types";
import ProductList from "@/app/components/ProductList";

const url = process.env.API_URL!;

export default async function Home() {
  let data: ApiResponse | null = null;

  try {
    const response = await fetch(url, {
      headers: {
        "x-api-key": process.env.API_KEY!,
      },
    });

    if (!response.ok) throw new Error("Failed to fetch");

    data = await response.json();
  } catch {
    return <p>Something went wrong. Please try again later.</p>;
  }

  if (!data) return null;

  return <ProductList data={data} />;
}
