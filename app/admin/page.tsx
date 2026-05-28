import { getCohorts } from "@/lib/data";
import { AdminForm } from "./AdminForm";

export default function AdminPage() {
  const cohorts = getCohorts();

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">결과물 등록</h2>
        <p className="text-gray-500">
          수강생의 프로젝트 링크와 정보를 입력하면 카드로 자동 정리됩니다.
        </p>
      </div>

      <AdminForm cohorts={cohorts} />
    </div>
  );
}
