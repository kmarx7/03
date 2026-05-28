import { ExternalLink } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES } from "@/lib/types";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const cat = CATEGORIES[project.category] ?? CATEGORIES.other;

  return (
    <Card className="group flex flex-col overflow-hidden hover:shadow-lg transition-all duration-200 border border-gray-200 hover:border-indigo-200 bg-white">
      {/* Emoji header */}
      <div className="flex items-center justify-center h-28 bg-gradient-to-br from-indigo-50 to-purple-50 text-5xl select-none">
        {cat.emoji}
      </div>

      <CardContent className="flex-1 p-4">
        {/* Category badge */}
        <Badge
          variant="secondary"
          className={`mb-2 text-xs font-medium ${cat.color} border-0`}
        >
          {cat.label}
        </Badge>

        {/* Title */}
        <h3 className="font-bold text-gray-900 text-base leading-snug mb-1 line-clamp-2">
          {project.title}
        </h3>

        {/* Author */}
        <p className="text-sm text-indigo-500 font-medium mb-2">
          👤 {project.author}
        </p>

        {/* Description */}
        <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
          {project.description}
        </p>
      </CardContent>

      <CardFooter className="px-4 pb-4 pt-0">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          프로젝트 보기
        </a>
      </CardFooter>
    </Card>
  );
}
