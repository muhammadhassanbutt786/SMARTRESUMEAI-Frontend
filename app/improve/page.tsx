"use client";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { improveResume } from "@/lib/api";
import DownloadButton from "@/components/DownloadButton";

export default function ImprovePage() {
  const params = useSearchParams();
  const resumeId = params.get("resumeId") ?? "";
  const jdId = params.get("jdId") ?? "";

  const { data, isLoading, isError } = useQuery({
    queryKey: ["improve", resumeId, jdId],
    queryFn: () => improveResume(resumeId, jdId).then((r) => r.data),
    enabled: !!resumeId && !!jdId,
  });

  if (isLoading) return <p className="text-gray-500">Generating improvements...</p>;
  if (isError) return <p className="text-red-500">Failed to generate improvements.</p>;
  if (!data) return null;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">AI-Improved Resume</h1>

      <div className="bg-white rounded-2xl shadow p-6 space-y-3">
        <h2 className="font-semibold text-lg">Improved Summary</h2>
        <p className="text-gray-700 leading-relaxed">{data.improved_summary}</p>
      </div>

      <div className="bg-white rounded-2xl shadow p-6 space-y-3">
        <h2 className="font-semibold text-lg">Improved Bullet Points</h2>
        <ul className="list-disc list-inside space-y-2 text-sm text-gray-700">
          {data.improved_bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl shadow p-4">
          <h2 className="font-semibold mb-2">Keywords Added</h2>
          <div className="flex flex-wrap gap-1">
            {data.added_keywords.map((k) => (
              <span key={k} className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full">{k}</span>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow p-4">
          <h2 className="font-semibold mb-2">Changes Made</h2>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            {data.changes_made.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </div>
      </div>

      <DownloadButton data={data} filename="smartresume-optimized.pdf" />
    </div>
  );
}
