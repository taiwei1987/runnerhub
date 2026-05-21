export type Locale = "zh" | "en";

export interface LocalizedString {
  zh: string;
  en: string;
}

export interface Shoe {
  id: string;
  brand: LocalizedString;
  model: LocalizedString;
  category: string;
  cushioning: LocalizedString;
  weight: string;
  drop: string;
  arch: string[];
  terrain: string;
  targetRunner: LocalizedString;
  priceRange: LocalizedString;
  releaseDate: string;
  description: LocalizedString;
}
