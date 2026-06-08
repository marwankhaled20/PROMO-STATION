import Image from "next/image";

export default function Page() {
  return (
    <>
      {/* Fixed Background */}
      <div className="fixed inset-0 -z-10">
        <Image
          src="/home/bghome.png"
          alt="Background"
          fill
          priority
          quality={100}
          className="object-cover object-center"
        />

        {/* Optional Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Page Content */}
      <main className="relative z-10 min-h-screen">
      </main>
    </>
  );
}