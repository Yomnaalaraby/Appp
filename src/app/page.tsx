import KissMenu from "@/components/KissMenu";
import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/features/Hero/HeroSection"; // الاستيراد الجديد
import BabyMaroSection from "@/features/BabyMaro/BabyMaroSection"; // <-- Import here
import MaroNowSection from "@/features/MaroNow/MaroNowSection";
import ConnectionSection from "@/features/Connection/ConnectionSection";
import GrandFinaleSection from "@/features/GrandFinale/GrandFinaleSection";

function PlaceholderSection({ id, title }: { id: string; title: string }) {
  return (
    <section id={id} className="min-h-screen flex items-center justify-center border-b border-neutral-900 relative">
      <h2 className="text-2xl text-neutral-600 font-mono">{title} Section</h2>
    </section>
  );
}

export default function Home() {
  return (
    <main className="relative bg-neutral-950 text-white min-h-screen overflow-x-hidden selection:bg-red-500/30">
      <FloatingHearts />
      <KissMenu />

      {/* السيكشن الحقيقي بتاعنا */}
      <HeroSection />
      <BabyMaroSection />
      <MaroNowSection />
      <ConnectionSection />
      <GrandFinaleSection />

      {/* باقي الـ Placeholders لحد ما نعملهم */}
    </main>
  );
}