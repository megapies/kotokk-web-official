import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Youtube } from "lucide-react";

export default function KalalandPage() {
  return (
    <div className="flex flex-col items-center justify-center">
      <section className="relative w-full h-screen max-h-[1024px] overflow-hidden text-white">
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
          <div className="container mx-auto px-4 flex items-center justify-center">
            <div className="w-full md:w-[70%] lg:w-[50%] flex flex-col gap-12 justify-center items-center">
              <Image
                src="/game-studio/twosome-battle/kalaland/logo.png"
                alt="Kalaland"
                width={800}
                height={400}
                className="w-full h-auto"
              />
              <div className="text-center flex flex-col gap-4 text-lg md:text-xl max-w-[80%]">
                <p>
                  กะลาแลนด์กำลังเรียกหาคนดี แต่ว่าดินแดนที่(โกง)กินง่ายขนาดนี้ มีคนดีดูแลได้เพียงหนึ่งเดียว
                </p>
                {/* <p>
                  เกมการ์ดกลยุทธสำหรับ 2 ผู้เล่น ที่ต้องปกป้องความดีของตัวเอง และทำลายความดีของผู้อื่น เพื่อปกครองกะลาแลนด์แต่เพียงผู้เดียว
                </p> */}
              </div>
              <div className="flex flex-col md:flex-row gap-4 justify-center items-center w-full">
                <Button variant={"black"} size={"xxl"} className="rounded-full w-full md:w-auto"><Youtube />วิธีการเล่น</Button>
                <Button variant={"black-outline"} size={"xxl"} className="rounded-full w-full md:w-auto">
                  <ShoppingCart size={8} />สั่งซื้อทันที
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative w-full h-screen max-h-[1024px] overflow-hidden text-white">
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
          <div className="container mx-auto grid grid-cols-5">
            <div className="span-3 flex items-center">
              <div className="flex flex-col gap-4">
                <div className="flex w-[100px]">
                  <Image
                    src="/game-studio/twosome-battle/kalaland/logo.png"
                    alt="Kalaland"
                    width={100}
                    height={100}
                    className="w-full"
                  />
                </div>
                <p>Description</p>
                <div className="flex gap-4">
                  <Button variant={"black"}>สำรวจภาคอื่นๆ</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}