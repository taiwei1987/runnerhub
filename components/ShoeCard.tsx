"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import type { Shoe, Locale } from "@/lib/types";

interface ShoeCardProps {
  shoe: Shoe;
}

const categoryColors: Record<string, string> = {
  "daily-training": "bg-green-100 text-green-800",
  racing: "bg-red-100 text-red-800",
  tempo: "bg-orange-100 text-orange-800",
  trail: "bg-amber-100 text-amber-800",
  stability: "bg-blue-100 text-blue-800",
};

export default function ShoeCard({ shoe }: ShoeCardProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations();

  return (
    <Link
      href={`/${locale}/shoe/${shoe.id}`}
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <p className="text-sm text-gray-500">{shoe.brand[locale]}</p>
          <h3 className="text-lg font-semibold text-gray-900">
            {shoe.model[locale]}
          </h3>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[shoe.category] || "bg-gray-100 text-gray-800"}`}
        >
          {t(`categories.${shoe.category}`)}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
        {shoe.description[locale]}
      </p>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
        <span>{t("shoe.weight")}: {shoe.weight}</span>
        <span>{t("shoe.drop")}: {shoe.drop}</span>
        <span>{shoe.priceRange[locale]}</span>
      </div>
    </Link>
  );
}
