import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { RiMenu2Fill } from "react-icons/ri";

export default function Navbar() {
  return (
    <nav className="fixed   w-full">
      <div className="mx-auto flex  max-w-7xl items-center justify-between px-10 py-5">
        <div className=" h-20 w-44  ">
          <a href={`#home`} className="">
            {" "}
            <Image
              src="/home/logo.png"
              alt="Promo Station Logo"
              width={1900}
              height={1900}
              className="object-contain  w-full h-full"
            />
          </a>
        </div>

        <div className="hidden items-center gap-12 md:flex">
          {["HOME", "SERVICES", "ABOUT", "WORK", "CONTACT"].map((item) => (
            <a
              key={item}
              href="#"
              className="relative text-sm font-semibold text-white/80 transition hover:text-[var(--gold)]"
            >
              {item}
              {item === "HOME" && (
                <span className="absolute -bottom-5 left-1/2 h-[2px] w-12 -translate-x-1/2 bg-[var(--gold)] shadow-[0_0_18px_var(--gold)]" />
              )}
            </a>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-5">
          <button className="hidden items-center gap-4 rounded-sm bg-[var(--gold)] px-7 py-4 text-sm font-bold text-black transition hover:opacity-90 md:flex">
            LET&apos;S TALK
            <FaArrowRight size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
}
