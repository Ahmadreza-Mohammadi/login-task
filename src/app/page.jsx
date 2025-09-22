import Image from "next/image";
import landingImage from "../../public/landing.png";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full sm:w-[420px] md:w-[640px] lg:w-[768px] xl:w-[1024px] h-screen flex flex-col justify-around items-center mx-auto">
      <div className="pt-20">
        <Image
          src={landingImage}
          alt="landing-image"
          width={300}
          height={300}
          priority
        />
      </div>

      <div className="px-[37px] flex flex-col items-center gap-2 w-full">
        <span className="text-[32px] font-bold text-center">
          Explore the app
        </span>
        <p className="text-[#000000B2] text-[17px] text-center">
          Now your finance are in one place and always under control
        </p>
      </div>

      <div className=" px-5 flex flex-col items-center gap-4 w-full">
        <Link
          href="/login"
          className="py-4 w-full bg-black text-white font-semibold text-base rounded-[10px] text-center cursor-pointer hover:bg-gray-800 transition"
        >
          Log in
        </Link>
        <Link
          href="/register"
          className="py-4 w-full border border-[#747474] font-semibold text-base rounded-[10px] text-center cursor-pointer hover:bg-gray-100 transition"
        >
          Create account
        </Link>
      </div>
    </div>
  );
}
