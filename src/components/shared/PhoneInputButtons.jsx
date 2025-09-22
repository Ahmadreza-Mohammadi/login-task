import { iranPhoneRegex } from "../constants/const";
import Toggle from "./Toggle";

export function PhoneInputButtons({
  phone,
  setError,
  setTimer,
  setStep,
  setResendAvailable,
}) {
  const handleContinue = () => {
    const trimmed = phone.replace(/\s+/g, "");
    if (!trimmed || !iranPhoneRegex.test(trimmed)) {
      setError("Please enter a valid phone number");
      return;
    }
    setError("");
    setStep("otp");
    setTimer(20);
    setResendAvailable(false);
  };

  return (
    <>
      <div className="w-full flex justify-between items-center">
        <span>Sync Contacts</span>
        <Toggle />
      </div>
      <button
        onClick={handleContinue}
        className="py-4 w-full  bg-black text-white font-semibold text-base rounded-[10px] text-center cursor-pointer hover:bg-gray-800 transition"
      >
        Continue
      </button>
    </>
  );
}
