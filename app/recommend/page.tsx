"use client";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getRecommendations } from "@/lib/api";
import { useAuth } from "@/app/providers";
import AuthGuard from "@/components/AuthGuard";

export default function RecommendPage() {
  const params = useSearchParams();
  const resumeId = params.get("resumeId") ?? "";
  const jdId = params.get("jdId") ?? "";
  const { user } = useAuth();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["recommend", resumeId, jdId],
    queryFn: () => getRecommendations(resumeId, jdId).then((r) => r.data),
    enabled: !!resumeId && !!jdId,
  });

  return (
    <AuthGuard>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Location-Based Recommendations</h1>
          {user?.location && (
            <p className="text-gray-500 mt-1">
              Personalized for <span className="font-medium text-brand">{user.location}</span>
            </p>
          )}
        </div>

        {!resumeId || !jdId ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-yellow-800">
            No resume or job description found. Please go back and complete the analysis first.
          </div>
        ) : isLoading ? (
          <div className="bg-white rounded-2xl shadow p-8 text-center text-gray-500">
            Fetching personalized recommendations...
          </div>
        ) : isError ? (
          <p className="text-red-500">Failed to fetch recommendations. Please try again.</p>
        ) : data ? (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="font-semibold text-lg mb-1">Market Insight</h2>
              <p className="text-gray-700">{data.job_market_insight}</p>
              <p className="text-sm text-gray-500 mt-2">
                Recommended format: <span className="font-medium">{data.recommended_format}</span>
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="font-semibold text-lg mb-2">Trending Skills in {data.location}</h2>
              <div className="flex flex-wrap gap-2">
                {data.trending_skills.map((s) => (
                  <span key={s} className="bg-indigo-100 text-indigo-700 text-sm px-3 py-1 rounded-full">{s}</span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="font-semibold text-lg mb-2">Resume Tips</h2>
              <ul className="list-disc list-inside space-y-2 text-sm text-gray-700">
                {data.resume_tips.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>

            {data.linkedin_job_searches?.length > 0 && (
              <div className="bg-white rounded-2xl shadow p-6">
                <h2 className="font-semibold text-lg mb-3">
                  Top 5 Relevant Jobs on LinkedIn
                  <span className="ml-2 text-xs font-normal text-gray-400">in {data.location}</span>
                </h2>
                <div className="space-y-3">
                  {data.linkedin_job_searches.map((job, i) => (
                    <a
                      key={i}
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-brand hover:bg-indigo-50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                        <span className="font-medium text-gray-800 group-hover:text-brand">{job.title}</span>
                      </div>
                      <span className="text-xs text-brand font-medium">Search on LinkedIn →</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </AuthGuard>
  );
}
