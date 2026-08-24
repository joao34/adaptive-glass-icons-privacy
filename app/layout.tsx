import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Política de Privacidade · Adaptive Glass Icons",
  description: "Política de privacidade da Adaptive Glass Icons, uma aplicação offline da JM Solutions.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
