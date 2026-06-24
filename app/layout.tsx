import type { Metadata } from "next";
import "./globals.css";
import Footer from "./home/components/Footer";

export const metadata: Metadata = {
  title: "Awais | Web Developer",
  description:
    "Premium portfolio homepage for Awais, a web developer building modern, responsive, high-performance websites.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full overflow-x-hidden bg-black text-white">
        {children}
        <Footer />
      </body>
    </html>
  );
}
