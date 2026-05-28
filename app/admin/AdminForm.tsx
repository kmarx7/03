"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES } from "@/lib/types";
import type { Category, Cohort } from "@/lib/types";
import { ProjectCard } from "@/components/ProjectCard";

interface AdminFormProps {
  cohorts: Cohort[];
}

const EMPTY = {
  title: "",
  author: "",
  url: "",
  category: "" as Category | "",
  description: "",
  cohortId: "",
};

export function AdminForm({ cohorts }: AdminFormProps) {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const preview = form.category
    ? {
        id: "preview",
        cohortId: form.cohortId || cohorts[0]?.id || "",
        title: form.title || "프로젝트 제목",
        author: form.author || "홍길동",
        url: form.url || "#",
        category: form.category as Category,
        description: form.description || "프로젝트 설명이 여기에 표시됩니다.",
        createdAt: new Date().toISOString().slice(0, 10),
      }
    : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "오류가 발생했습니다.");
      } else {
        setSuccess(true);
        setForm(EMPTY);
        router.refresh();
      }
    } catch {
      setError("네트워크 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-10 items-start">
      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 max-w-lg space-y-5">
        {/* Cohort */}
        <div className="space-y-1.5">
          <Label>기수 선택 *</Label>
          <Select
            value={form.cohortId}
            onValueChange={(v) => setForm((f) => ({ ...f, cohortId: v ?? "" }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="기수를 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              {cohorts.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.emoji} {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <Label>프로젝트 제목 *</Label>
          <Input
            placeholder="예) AI 여행 플래너"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            required
          />
        </div>

        {/* Author */}
        <div className="space-y-1.5">
          <Label>학생 이름 *</Label>
          <Input
            placeholder="예) 홍길동"
            value={form.author}
            onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
            required
          />
        </div>

        {/* URL */}
        <div className="space-y-1.5">
          <Label>프로젝트 링크 *</Label>
          <Input
            type="url"
            placeholder="https://..."
            value={form.url}
            onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
            required
          />
        </div>

        {/* Category */}
        <div className="space-y-1.5">
          <Label>카테고리 *</Label>
          <Select
            value={form.category}
            onValueChange={(v) => setForm((f) => ({ ...f, category: v as Category }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="카테고리를 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(CATEGORIES).map(([key, cat]) => (
                <SelectItem key={key} value={key}>
                  {cat.emoji} {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <Label>한 줄 설명</Label>
          <Textarea
            placeholder="프로젝트를 한 줄로 설명해주세요"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            rows={2}
          />
        </div>

        {error && (
          <p className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
        )}
        {success && (
          <p className="text-sm text-green-600 bg-green-50 px-3 py-2 rounded-lg">
            ✅ 등록이 완료되었습니다!
          </p>
        )}

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "저장 중..." : "🚀 등록하기"}
        </Button>
      </form>

      {/* Preview */}
      <div className="w-72 sticky top-8">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
          카드 미리보기
        </p>
        {preview ? (
          <ProjectCard project={preview} />
        ) : (
          <div className="border-2 border-dashed border-gray-200 rounded-xl h-52 flex items-center justify-center text-gray-300 text-sm">
            카테고리를 선택하면<br />미리보기가 표시됩니다
          </div>
        )}
      </div>
    </div>
  );
}
