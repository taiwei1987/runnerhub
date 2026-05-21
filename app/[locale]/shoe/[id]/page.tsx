import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getShoeById } from "@/lib/shoes";
import type { Locale } from "@/lib/types";
import Header from "@/components/Header";

export default async function ShoeDetailPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id, locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const t = await getTranslations();
  const shoe = getShoeById(id);

  if (!shoe) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 mb-6"
        >
          &larr; {t("shoe.back")}
        </Link>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500 mb-1">{shoe.brand[locale]}</p>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {shoe.model[locale]}
          </h1>

          <p className="text-gray-700 mb-6">{shoe.description[locale]}</p>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoRow label={t("shoe.category")} value={t(`categories.${shoe.category}`)} />
            <InfoRow label={t("shoe.terrain")} value={t(`terrains.${shoe.terrain}`)} />
            <InfoRow label={t("shoe.weight")} value={shoe.weight} />
            <InfoRow label={t("shoe.drop")} value={shoe.drop} />
            <InfoRow label={t("shoe.cushioning")} value={shoe.cushioning[locale]} />
            <InfoRow
              label={t("shoe.arch")}
              value={shoe.arch.map((a) => t(`archTypes.${a}`)).join(", ")}
            />
            <InfoRow label={t("shoe.priceRange")} value={shoe.priceRange[locale]} />
            <InfoRow label={t("shoe.releaseDate")} value={shoe.releaseDate} />
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100">
            <p className="text-sm font-medium text-gray-700 mb-1">
              {t("shoe.targetRunner")}
            </p>
            <p className="text-gray-900">{shoe.targetRunner[locale]}</p>
          </div>
        </div>
      </main>
    </>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-medium text-gray-900">{value}</p>
    </div>
  );
}
