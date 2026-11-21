import type { Metadata, Viewport } from "next";
import { Kanit } from "next/font/google";
import { Snowfall } from "@/components/Snowfall";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["thai", "latin"],
  weight: ["400", "600", "800"],
});

export const metadata: Metadata = {
  title: "Christmas BINGO!",
  description: "เกมบิงโกคริสต์มาสสำหรับงานอีเวนต์",
};

export const viewport: Viewport = {
  themeColor: "#0b2a1f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${kanit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Snowfall />
        <div className="relative z-10 flex-1 flex flex-col">{children}</div>
      </body>
    </html>
  );
}
