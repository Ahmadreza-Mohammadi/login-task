"use client"

import { useRef } from "react";

export function OtpInputs({ phone, otpError, otpValues, setOtpValues, handleVerify }) {
  const inputsRef = useRef([]);

  const handleOtpChange = (e, index) => {
    const value = e.target.value.slice(0, 1);
    const newOtp = [...otpValues];
    newOtp[index] = value;
    setOtpValues(newOtp);

    // auto focus on next input
    if (value && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1].focus();
    }

    // auto submit when inputs are full
    if (newOtp.every((val) => val !== "")) {
      handleVerify(newOtp);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <span className="text-3xl font-bold">Enter code</span>
        <p className="text-[#000000B2] text-base w-4/5">
          We've sent an SMS with an activation code to your phone{" "}
          <span className="text-black">+98 {phone}</span>
        </p>
      </div>
      <div className="w-full flex justify-between gap-2">
        {otpValues.map((val, i) => (
          <input
            key={i}
            type="number"
            maxLength={1}
            value={val}
            ref={(el) => (inputsRef.current[i] = el)}
            onChange={(e) => handleOtpChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className={`py-6 border text-[28px] font-semibold rounded-[15px] w-1/5 text-center outline-none text-lg ${
              otpError
                ? "border-red-500 focus:border-red-500"
                : "border-[#D8DADC] focus:border-black"
            }`}
          />
        ))}
      </div>
      {otpError && (
        <span className="text-red-500 text-sm text-center">{otpError}</span>
      )}
    </div>
  );
}
