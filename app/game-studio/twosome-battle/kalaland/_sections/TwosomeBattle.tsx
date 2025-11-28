import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function TwosomeBattleSection() {
  return (
    <section className="relative w-full h-fit text-white bg-gradient-to-br from-[#1D3C4D] to-[#3C7690]">
      {/* Content inside (optional) */}
      <div className="relative z-10 container mx-auto h-full flex flex-col lg:flex-row py-8">
        {/* Left (top on mobile) */}
        <div className="flex-1 flex flex-col gap-2 justify-center items-center w-full p-6">
          <Image
            src="/game-studio/twosome-battle/logo-std.png"
            alt="TwosomeBattle"
            width={800}
            height={200}
            className="w-[80%] h-auto"
          />
          <div className="text-center flex flex-col gap-4 mt-12 text-lg md:text-xl max-w-[80%]">
            <div className="flex justify-center items-center gap-4">
              <span className="font-serif font-semibold opacity-20 text-5xl">“</span>
              <span className="font-black text-2xl">โลกแห่งการต่อสู้... ที่ไม่ต้องมีปาร์ตี้ใหญ่</span>
              <span className="font-serif font-semibold opacity-20 text-5xl">”</span>
            </div>
            <p>
              พบกับ <b>Twosome Battle</b> ซีรีส์บอร์ดเกมสำหรับ ผู้เล่น 2 คนโดยเฉพาะ
            </p>
            <p>
              สร้างมาเพื่อผู้เล่นที่อยากสนุกแบบเป็นกันเอง ไม่ต้องรวมกลุ่มใหญ่ <br/>
              จะเล่นกับคนรัก เพื่อนสนิท หรือคนในครอบครัวก็เข้าถึงง่าย
            </p>
            <p className="mt-8">
              พร้อมเลือกผจญภัยไปกับหลากหลายธีมและเนื้อเรื่องในแต่ละภาคของซีรีส์
            </p>
          </div>
          <div className="flex flex-col md:flex-row mt-2 gap-4 justify-center items-center w-full">
            <Button variant={"black"} size={"xxl"} className="rounded-full w-full md:w-auto">สำรวจภาคอื่นๆ</Button>
          </div>
        </div>

        {/* Right (bottom on mobile) */}
        <div className="lg:flex-1 flex w-full items-center justify-center">
          <div className="hidden lg:block">
            <Image
              src="/game-studio/twosome-battle/kalaland/twosome-side-image.png"
              width={600}
              height={800}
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