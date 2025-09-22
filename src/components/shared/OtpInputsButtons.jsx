export function OtpInputsButtons({
  handleVerify,
  resendAvailable,
  setResendAvailable,
  setOtpValues,
  timer,
  setTimer,
}) {
  const handleResend = () => {
    setOtpValues(["", "", "", "", ""]);
    setTimer(20);
    setResendAvailable(false);
    alert("Code resent done");
  };

  return (
    <div className="w-full flex flex-col items-center gap-2">
      {!resendAvailable ? (
        <span className="font-bold text-[#000000B2]">
          Send code again:{" "}
          <span className="font-normal">
            {String(Math.floor(timer / 60)).padStart(2, "0")}:
            {String(timer % 60).padStart(2, "0")}
          </span>
        </span>
      ) : (
        <button
          onClick={handleResend}
          className="text-blue-500 underline text-sm"
        >
          Resend Code
        </button>
      )}
      <button
        onClick={handleVerify}
        className="py-4 w-full bg-black text-white font-semibold text-base rounded-[10px] text-center cursor-pointer hover:bg-gray-800 transition"
      >
        Continue
      </button>
    </div>
  );
}

export default OtpInputsButtons;
