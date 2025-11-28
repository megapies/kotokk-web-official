import Image from "next/image";
import { Button } from "@/components/ui/button"
import HeroSection from "./_sections/Hero"
import TwosomeBattleSection from "./_sections/TwosomeBattle"

export default function KalalandPage() {
  return (
    <div className="flex flex-col items-center justify-center">
      <HeroSection />
      <TwosomeBattleSection />
    </div>
  );
}