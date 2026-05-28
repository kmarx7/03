export type Category =
  | "webapp"
  | "game"
  | "ai"
  | "dashboard"
  | "portfolio"
  | "commerce"
  | "tool"
  | "other";

export const CATEGORIES: Record<Category, { label: string; emoji: string; color: string }> = {
  webapp: { label: "웹앱", emoji: "🌐", color: "bg-blue-100 text-blue-700" },
  game: { label: "게임", emoji: "🎮", color: "bg-purple-100 text-purple-700" },
  ai: { label: "AI/챗봇", emoji: "🤖", color: "bg-green-100 text-green-700" },
  dashboard: { label: "대시보드", emoji: "📊", color: "bg-orange-100 text-orange-700" },
  portfolio: { label: "포트폴리오", emoji: "💼", color: "bg-gray-100 text-gray-700" },
  commerce: { label: "커머스", emoji: "🛒", color: "bg-rose-100 text-rose-700" },
  tool: { label: "툴/유틸리티", emoji: "🔧", color: "bg-yellow-100 text-yellow-700" },
  other: { label: "기타", emoji: "✨", color: "bg-teal-100 text-teal-700" },
};

export interface Cohort {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export interface Project {
  id: string;
  cohortId: string;
  title: string;
  author: string;
  url: string;
  category: Category;
  description: string;
  createdAt: string;
}
