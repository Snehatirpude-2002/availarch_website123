import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
 
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});
 
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
 
export const metadata: Metadata = {
  title: "AvailArch | Interior Design Studio",
  description:
    "Discover thoughtful interior design, architectural spaces and bespoke furniture by AvailArch.",
};
 
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
<html lang="en" className={`${playfair.variable} ${inter.variable}`}>
<body className="bg-cream text-ink font-body antialiased">
        {children}
</body>
</html>
  );
}