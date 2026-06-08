import Image from "next/image";
import BigCard from "./BigCard";

export default function Page() {
  return (
    <>
      {/* Fixed Background */}
      <div className="fixed inset-0 " id="home">
        <Image
          src="/home/bghome.png"
          alt="Background"
          width={500}
          height={500}
          className="object-cover object-center w-full h-full"
        />

        {/* Optional Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <BigCard />
    </>
  );
}
