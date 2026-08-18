import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Primo Strength | Master the Heavy Lift",
  description: "Cinematic high-performance gym & athlete scrollytelling experience.",
  keywords: ["Primo Strength", "Deadlift", "Fitness Pass", "Heavy Lifting", "Powerlifting", "High Performance"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} dark scroll-smooth`}>
      <body className={`${outfit.className} bg-black text-white overflow-x-hidden min-h-screen antialiased selection:bg-red-600 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
