"use client";

import { useTranslations, useLocale } from "next-intl";
import type { Locale } from "@/lib/types";

interface FilterPanelProps {
  brands: string[];
  selectedBrand: string;
  selectedCategory: string;
  selectedTerrain: string;
  onBrandChange: (brand: string) => void;
  onCategoryChange: (category: string) => void;
  onTerrainChange: (terrain: string) => void;
  onReset: () => void;
}

export default function FilterPanel({
  brands,
  selectedBrand,
  selectedCategory,
  selectedTerrain,
  onBrandChange,
  onCategoryChange,
  onTerrainChange,
  onReset,
}: FilterPanelProps) {
  const t = useTranslations();
  const locale = useLocale() as Locale;

  const categories = ["daily-training", "racing", "tempo", "trail", "stability"];
  const terrains = ["road", "trail", "track"];

  const hasFilters = selectedBrand || selectedCategory || selectedTerrain;

  return (
    <div className="flex flex-wrap gap-3 items-center">
      <select
        value={selectedBrand}
        onChange={(e) => onBrandChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
      >
        <option value="">{t("search.allBrands")}</option>
        {brands.map((brand) => (
          <option key={brand} value={brand}>
            {brand}
          </option>
        ))}
      </select>

      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
      >
        <option value="">{t("search.allCategories")}</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {t(`categories.${cat}`)}
          </option>
        ))}
      </select>

      <select
        value={selectedTerrain}
        onChange={(e) => onTerrainChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
      >
        <option value="">{t("search.allTerrains")}</option>
        {terrains.map((terrain) => (
          <option key={terrain} value={terrain}>
            {t(`terrains.${terrain}`)}
          </option>
        ))}
      </select>

      {hasFilters && (
        <button
          onClick={onReset}
          className="px-3 py-2 text-sm text-blue-600 hover:text-blue-800"
        >
          {t("search.reset")}
        </button>
      )}
    </div>
  );
}
