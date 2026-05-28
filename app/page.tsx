import { redirect } from "next/navigation";
import { getCohorts } from "@/lib/data";

export default function HomePage() {
  const cohorts = getCohorts();
  if (cohorts.length > 0) {
    redirect(`/${cohorts[0].id}`);
  }

  return (
    <div className="flex items-center justify-center h-full text-gray-400">
      등록된 기수가 없습니다.
    </div>
  );
}
