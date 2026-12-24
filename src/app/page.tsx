import { Hero } from "@/components/sections/Hero";
import { HowToOrder } from "@/components/sections/HowToOrder";
import { PiecesTable } from "@/components/sections/PiecesTable";
import { BringYourFabric } from "@/components/sections/BringYourFabric";
import { SizeGuide } from "@/components/sections/SizeGuide";
import { Reviews } from "@/components/sections/Reviews";
import { GoodToKnow } from "@/components/sections/GoodToKnow";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <HowToOrder />
      <PiecesTable />
      <BringYourFabric />
      <SizeGuide />
      <Reviews />
      <GoodToKnow />
    </main>
  );
}
