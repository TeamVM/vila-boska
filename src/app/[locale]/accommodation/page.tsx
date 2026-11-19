import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Header } from "@/components/layout/Header";
import { AccommodationGrid } from "@/components/accommodation/AccommodationGrid";
import { Footer } from "@/components/layout/Footer";
import { accommodations } from "@/data/accommodations";
import { getLocalizedMetadata } from "@/i18n/seo-metadata";

export function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return getLocalizedMetadata(params, "accommodation");
}

export default async function AccommodationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "accommodation" });

  return (
    <main className="min-h-screen bg-[#f5f0e7] text-[#282a26]">
      <Header locale={locale} />
      <section className="container-shell py-16">
        <div className="mb-8 text-center">
          <h1 className="font-serif text-5xl text-[#282a26] md:text-7xl">{t("pageTitle")}</h1>
        </div>
        <AccommodationGrid items={accommodations} locale={locale} />
      </section>
      <Footer locale={locale} />
    </main>
  );
}
