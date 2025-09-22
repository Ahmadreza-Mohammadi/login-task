import Image from "next/image";
import Link from "next/link";
import backIcon from "../../../public/Back.png";
import star from "../../../public/Star8.png";

export function Header({ step, setStep }) {
  return (
    <div className="w-full flex justify-between pt-12">
      {step === "otp" ? (
        <Image
          className="cursor-pointer"
          src={backIcon}
          alt="back-icon"
          onClick={() => setStep("phone")}
        />
      ) : (
        <Link href={"/"}>
          <Image className="cursor-pointer" src={backIcon} alt="back-icon" />
        </Link>
      )}
      <Image className="cursor-pointer" src={star} alt="star-icon" />
    </div>
  );
}
