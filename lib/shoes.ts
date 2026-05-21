import shoesData from "@/data/shoes.json";
import type { Shoe } from "./types";

export function getAllShoes(): Shoe[] {
  return shoesData as Shoe[];
}

export function getShoeById(id: string): Shoe | undefined {
  return (shoesData as Shoe[]).find((shoe) => shoe.id === id);
}

export function getAllBrands(locale: "zh" | "en"): string[] {
  const brands = new Set(
    (shoesData as Shoe[]).map((shoe) => shoe.brand[locale])
  );
  return Array.from(brands).sort();
}
