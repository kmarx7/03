import { NextRequest, NextResponse } from "next/server";
import { saveProject } from "@/lib/data";
import type { Project, Category } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, author, url, category, description, cohortId } = body;

    if (!title || !author || !url || !category || !cohortId) {
      return NextResponse.json({ error: "필수 항목이 누락되었습니다." }, { status: 400 });
    }

    const project: Project = {
      id: `p${Date.now()}`,
      cohortId,
      title,
      author,
      url,
      category: category as Category,
      description: description ?? "",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    saveProject(project);
    return NextResponse.json({ success: true, project });
  } catch {
    return NextResponse.json({ error: "저장 중 오류가 발생했습니다." }, { status: 500 });
  }
}
