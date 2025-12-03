import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function StorySection() {
  return (
    <section className="relative w-full h-fit text-white bg-gradient-to-br from-[#1D3C4D] to-[#3C7690]">
      {/* Content inside (optional) */}
      <div className="relative z-10 container mx-auto h-full flex flex-col lg:flex-row py-8">
        {/* Left (top on mobile) */}
        <div className="flex-1 flex flex-col gap-2 justify-center items-center w-full p-6">
          <div className="text-left flex flex-col gap-4 mt-12 text-lg md:text-xl max-w-[80%]">
            <p>
              กาลครั้งหนึ่ง เมื่อไม่นานมานี้
            </p>
            <p>
              ในดินแดนแห่งหนึ่งนามว่า <b>กะลาแลนด์</b> <br/>
              เป็นดินแดนที่อุดมสมบูรณ์ ในน้ำมีปืน ในนามีแป้ง
            </p>
            <p>
              เมืองที่ดีขนาดนี้ จะคนดูแลได้อย่างไร?
            </p>
            <p>
             เหล่าคนดีมากมายจึงเสนอตัวเข้ามาดูแล <br/>
             แต่ดินแดนที่(โกง)กินง่ายขนาดนี้ มีคนดีดูแลได้เพียงหนึ่งเดียว
            </p>
            <p>
              สร้างมาเพื่อผู้เล่นที่อยากสนุกแบบเป็นกันเอง ไม่ต้องรวมกลุ่มใหญ่ <br/>
              จะเล่นกับคนรัก เพื่อนสนิท หรือคนในครอบครัวก็เข้าถึงง่าย
            </p>
          </div>
        </div>

        {/* Right (bottom on mobile) */}
        <div className="lg:flex-1 flex items-center justify-center">
          <div className="hidden lg:block">
            <Image
              src="/game-studio/twosome-battle/kalaland/twosome-side-image.png"
              width={100}
              height={200}
              alt="TwosomeBattle" className="rounded-md" />
          </div>
          {/* <div className="lg:hidden block w-[90%]">
            <Image
              src="/game-studio/twosome-battle/kalaland/twosome-side-image-sm.png"
              width={800}
              height={450}
              alt="TwosomeBattle" className="rounded-md" />
          </div> */}
        </div>
      </div>
    </section>
  );
}