import { HeroSection } from "@/components/home/HeroSection";
import { TopPromos } from "@/components/home/TopPromos";
import { ExpiringSection } from "@/components/home/ExpiringSection";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { NewlyAdded } from "@/components/home/NewlyAdded";
import { GuideCard } from "@/components/guide/GuideCard";
import { guides } from "@/data/guides";

export default function Home() {
  return (
    <>
      <HeroSection />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 lg:px-8 lg:py-16">
        <TopPromos />
        <ExpiringSection />
        <CategoryShowcase />
        <NewlyAdded />

        {/* Guide section */}
        <section>
          <h2 className="mb-6 text-2xl font-bold text-foreground">
            활용 가이드
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
