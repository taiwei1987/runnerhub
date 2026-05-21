"use client";

import { useState, useMemo } from "react";
import Fuse from "fuse.js";
import { useLocale, useTranslations } from "next-intl";
import type { Shoe, Locale } from "@/lib/types";
import ShoeCard from "./ShoeCard";
import FilterPanel from "./FilterPanel";

interface ShoeListProps {
  shoes: Shoe[];
  brands: string[];
}

export default function ShoeList({ shoes, brands }: ShoeListProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations();

  const [query, setQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedTerrain, setSelectedTerrain] = useState("");

  const fuse = useMemo(
    () =>
      new Fuse(shoes, {
        keys: [
          `brand.${locale}`,
          `model.${locale}`,
          `description.${locale}`,
          `targetRunner.${locale}`,
          `cushioning.${locale}`,
        ],
        threshold: 0.3,
      }),
    [shoes, locale]
  );

  const filteredShoes = useMemo(() => {
    let results = query
      ? fuse.search(query).map((r) => r.item)
      : shoes;

    if (selectedBrand) {
      results = results.filter((s) => s.brand[locale] === selectedBrand);
    }
    if (selectedCategory) {
      results = results.filter((s) => s.category === selectedCategory);
    }
    if (selectedTerrain) {
      results = results.filter((s) => s.terrain === selectedTerrain);
    }

    return results;
  }, [query, shoes, fuse, selectedBrand, selectedCategory, selectedTerrain, locale]);

  return (
    <div>
      <div className="mb-6 space-y-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("search.placeholder")}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <FilterPanel
          brands={brands}
          selectedBrand={selectedBrand}
          selectedCategory={selectedCategory}
          selectedTerrain={selectedTerrain}
          onBrandChange={setSelectedBrand}
          onCategoryChange={setSelectedCategory}
          onTerrainChange={setSelectedTerrain}
          onReset={() => {
            setSelectedBrand("");
            setSelectedCategory("");
            setSelectedTerrain("");
          }}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredShoes.map((shoe) => (
          <ShoeCard key={shoe.id} shoe={shoe} />
        ))}
      </div>

      {filteredShoes.length === 0 && (
        <p className="text-center text-gray-500 py-12">
          {locale === "zh" ? "没有找到匹配的跑鞋" : "No matching shoes found"}
        </p>
      )}

      <p className="text-center text-sm text-gray-400 mt-8">
        {t("footer.total", { count: shoes.length })}
      </p>
    </div>
  );
}
