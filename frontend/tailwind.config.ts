import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        slack: {
          sidebar: "#3F0E40",      // 슬랙 고유의 진한 보라색
          sidebarHover: "#350d36", // 사이드바 호버 색
          textSidebar: "#cfc3cf",  // 사이드바 텍스트 (연보라)
          active: "#1164A3",       // 활성화된 메뉴 (파란색)
          main: "#ffffff",         // 메인 흰색 배경
          header: "#ffffff",       // 헤더 배경
          border: "#e2e2e2",       // 연한 테두리
          text: "#1d1c1d",         // 기본 검정 텍스트
          muted: "#616061",        // 회색 텍스트 (날짜 등)
        },
      },
    },
  },
  plugins: [],
};
export default config;