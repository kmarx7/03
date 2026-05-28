import { notFound } from "next/navigation";
import { getCohortById, getProjectsByCohort } from "@/lib/data";
import { ProjectCard } from "@/components/ProjectCard";

interface Props {
  params: Promise<{ cohortId: string }>;
}

export default async function CohortPage({ params }: Props) {
  const { cohortId } = await params;
  const cohort = getCohortById(cohortId);
  if (!cohort) notFound();

  const projects = getProjectsByCohort(cohortId);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl">{cohort.emoji}</span>
          <h2 className="text-3xl font-bold text-gray-900">{cohort.name}</h2>
        </div>
        <p className="text-gray-500">{cohort.description}</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium">
            총 {projects.length}개 프로젝트
          </span>
        </div>
      </div>

      {/* Cards grid */}
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="text-5xl mb-4">📭</p>
          <p className="text-gray-400 text-lg">아직 등록된 프로젝트가 없습니다.</p>
          <p className="text-gray-300 text-sm mt-1">결과물 등록 메뉴에서 추가해보세요!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
