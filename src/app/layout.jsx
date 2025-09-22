import { Poppins } from "next/font/google";
import "./globals.css";
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "My Next.js App",
  description: "Using Poppins font",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" className="flex justify-center">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
