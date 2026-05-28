import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { getCohorts } from "@/lib/data";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "바이브갤러리 — 수강생 결과물 모음",
  description: "바이브코딩 수강생들의 프로젝트 결과물을 모아봅니다.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cohorts = getCohorts();

  return (
    <html lang="ko">
      <body className={`${geist.className} bg-gray-50 antialiased`}>
        <div className="flex min-h-screen">
          <Sidebar cohorts={cohorts} />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}
