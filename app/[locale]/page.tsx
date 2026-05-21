import { getLocale } from "next-intl/server";
import { getAllShoes, getAllBrands } from "@/lib/shoes";
import type { Locale } from "@/lib/types";
import Header from "@/components/Header";
import ShoeList from "@/components/ShoeList";

export default async function HomePage() {
  const locale = (await getLocale()) as Locale;
  const shoes = getAllShoes();
  const brands = getAllBrands(locale);

  return (
    <>
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        <ShoeList shoes={shoes} brands={brands} />
      </main>
    </>
  );
}
