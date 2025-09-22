"use client";

import { useState, useEffect } from "react";
import { MockOtpCode } from "../../components/constants/const";
import { Header } from "../../components/shared/Header";
import { PhoneInput } from "../../components/shared/PhoneInput";
import { OtpInputs } from "../../components/shared/OtpInputs";
import { PhoneInputButtons } from "../../components/shared/PhoneInputButtons";
import { OtpInputsButtons } from "../../components/shared/OtpInputsButtons";

export default function Page() {
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpValues, setOtpValues] = useState(["", "", "", "", ""]);
  const [timer, setTimer] = useState(20);
  const [resendAvailable, setResendAvailable] = useState(false);

  const handleVerify = (otpToCheck = otpValues) => {
    const enteredCode = otpToCheck.join("");
    if (enteredCode !== MockOtpCode) {
      setOtpError("Wrong code, please try again");
    } else {
      setOtpError("");
      alert("✅ Correct Code! (mock check passed)");
    }
  };

  // resend timer
  useEffect(() => {
    if (step === "otp" && !resendAvailable) {
      if (timer === 0) {
        setResendAvailable(true);
        return;
      }
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer, step, resendAvailable]);

  return (
    <div className="px-5 w-full sm:w-[420px] md:w-[640px] lg:w-[768px] xl:w-[1024px] h-screen flex flex-col justify-between mx-auto">
      <Header step={step} setStep={setStep} />

      {step === "phone" && (
        <PhoneInput error={error} phone={phone} setPhone={setPhone} />
      )}

      {step === "otp" && (
        <OtpInputs
          phone={phone}
          otpError={otpError}
          otpValues={otpValues}
          setOtpValues={setOtpValues}
          handleVerify={handleVerify}
        />
      )}

      <div className="pb-8 flex flex-col items-center gap-8">
        {step === "phone" && (
          <PhoneInputButtons
            phone={phone}
            setError={setError}
            setStep={setStep}
            setTimer={setTimer}
            setResendAvailable={setResendAvailable}
          />
        )}

        {step === "otp" && (
          <OtpInputsButtons
            handleVerify={() => handleVerify(otpValues)}
            resendAvailable={resendAvailable}
            setResendAvailable={setResendAvailable}
            setOtpValues={setOtpValues}
            timer={timer}
            setTimer={setTimer}
          />
        )}
      </div>
    </div>
  );
}
