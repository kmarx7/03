"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Cohort } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PlusCircle } from "lucide-react";

interface SidebarProps {
  cohorts: Cohort[];
}

export function Sidebar({ cohorts }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-gray-100">
        <h1 className="text-xl font-bold text-gray-900 leading-tight">
          🎨 바이브갤러리
        </h1>
        <p className="text-xs text-gray-400 mt-1">수강생 결과물 모음</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <p className="px-3 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          기수
        </p>
        <ul className="space-y-1">
          {cohorts.map((cohort) => {
            const isActive = pathname === `/${cohort.id}`;
            return (
              <li key={cohort.id}>
                <Link
                  href={`/${cohort.id}`}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <span className="text-lg">{cohort.emoji}</span>
                  <span>{cohort.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Admin link */}
      <div className="px-3 py-4 border-t border-gray-100">
        <Link
          href="/admin"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
            pathname === "/admin"
              ? "bg-indigo-50 text-indigo-700"
              : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
          )}
        >
          <PlusCircle className="w-4 h-4" />
          <span>결과물 등록</span>
        </Link>
      </div>
    </aside>
  );
}
