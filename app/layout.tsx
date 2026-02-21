import type { Metadata } from "next";
import { Inter, Noto_Serif_KR } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const notoSerif = Noto_Serif_KR({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-noto-serif",
});

export const metadata: Metadata = {
  title: "송선정 (SONG SUNJUNG) - 프로필",
  description: "대학교수 송선정의 개인 프로필 웹사이트입니다. 자연친화적이고 단아한 공간.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${inter.variable} ${notoSerif.variable} font-sans antialiased bg-[#FDFCF7] text-[#333333]`}
      >
        {children}
      </body>
    </html>
  );
}
