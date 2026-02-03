import type { Metadata } from "next";
import "./globals.css"; // 전역 스타일 불러오기

export const metadata: Metadata = {
  title: "CASCORD",
  description: "Slack style + Discord features",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      {/* 가장 바깥쪽에는 body 태그가 필수입니다 */}
      <body>{children}</body>
    </html>
  );
}