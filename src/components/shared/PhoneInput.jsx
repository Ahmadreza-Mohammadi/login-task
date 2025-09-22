export function PhoneInput({ error, phone, setPhone }) {
  return (
    <div className="flex flex-col gap-16">
      <div className="flex flex-col gap-4">
        <span className="text-3xl font-bold">Log in</span>
        <p className="text-[#000000B2] text-base w-4/5">
          Please confirm your country code and enter your phone number.
        </p>
      </div>
      <div className="flex flex-col">
        <div
          className={`flex py-5 border-b ${
            error ? "border-red-500" : "border-[#D8DADC]"
          }`}
        >
          <span className="border-r border-[#D8DADC] pr-4">+98</span>
          <input
            className="pl-4 w-full outline-none"
            placeholder="912 345 6789"
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        {error && (
          <span className="text-red-500 text-sm mt-8 text-center">{error}</span>
        )}
      </div>
    </div>
  );
}
