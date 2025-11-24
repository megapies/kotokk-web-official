import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function KalalandPage() {
  return (
    <div className="flex flex-col items-center justify-center">
      <section className="relative w-full h-screen max-h-[500px] overflow-hidden text-white">
        <nav className="absolute top-0 left-0 w-full z-20 bg-black/50">
          <div className="flex flex-row items-center justify-between px-16 py-4">
            <div>
              Twosome Battle
            </div>
            <div className="flex flex-row items-center justify-left gap-4">
              <Link href="/">Home</Link>
              <Link href="/">About</Link>
              <Link href="/">Contact</Link>
              <Link href="/">Contact</Link>
              <Link href="/">Contact</Link>
            </div>
          </div>
        </nav>
        <Image
          src="/game-studio/twosome-battle/kalaland/hero-bg.png"
          alt="Kalaland"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Black Overlay 75% */}
        <div className="absolute inset-0 bg-black/75"></div>

        {/* Content inside (optional) */}
        <div className="relative z-10 flex h-full pt-16">
          <div className="container mx-auto flex flex-row justify-between">
            <div className="flex-3 flex items-center">
              <div className="flex flex-col gap-4">
                <div>
                  KalaLand Logo
                </div>
                <p>Description</p>
                <div className="flex gap-4">
                  <Button variant={"black"}>วิธีการเล่น</Button>
                  <Button>สั่งซื้อ</Button>
                </div>
              </div>
            </div>
            <div className="flex-2">
              Image
            </div>
          </div>
        </div>
      </section>
      <div>
        Section 2
      </div>
    </div>
  );
}