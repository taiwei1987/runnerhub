import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RunnerHub - 跑鞋数据库",
  description:
    "全球跑鞋数据库，覆盖 Nike、ASICS、李宁、特步等品牌，帮你找到最适合的跑鞋。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
