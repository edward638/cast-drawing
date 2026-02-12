import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import Header from "@/components/header";
import Footer from "@/components/footer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Drawing from the Cast | Art Students League of New York",
  description:
    "Learn to draw from plaster casts in the tradition of the Old Masters. Monday & Tuesday classes at the Art Students League of New York.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={playfair.variable}>
      <body className="flex min-h-screen flex-col bg-[#FFFBF0] text-[#2C2824] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
