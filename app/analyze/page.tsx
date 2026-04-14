"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { analyzeResume } from "@/lib/api";
import ATSScoreGauge from "@/components/ATSScoreGauge";
import SkillMatchChart from "@/components/SkillMatchChart";

export default function AnalyzePage() {
  const params = useSearchParams();
  const router = useRouter();
  const resumeId = params.get("resumeId") ?? "";
  const jdId = params.get("jdId") ?? "";

  const { data, isLoading, isError } = useQuery({
    queryKey: ["analyze", resumeId, jdId],
    queryFn: () => analyzeResume(resumeId, jdId).then((r) => r.data),
    enabled: !!resumeId && !!jdId,
  });

  if (isLoading) return <p className="text-gray-500">Analyzing your resume...</p>;
  if (isError) return <p className="text-red-500">Analysis failed. Please go back and try again.</p>;
  if (!data) return null;

  const result = data.result_json;

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Analysis Results</h1>

      <div className="bg-white rounded-2xl shadow p-6 flex flex-col sm:flex-row gap-8 items-center">
        <ATSScoreGauge score={result.ats_score} />
        <div className="flex-1 space-y-1">
          <p className="text-sm text-gray-500">Keyword Match</p>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-brand h-3 rounded-full transition-all"
              style={{ width: `${result.keyword_match_percentage}%` }}
              role="progressbar"
              aria-valuenow={result.keyword_match_percentage}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
          <p className="text-sm font-medium">{result.keyword_match_percentage}% match</p>
          <p className="text-sm text-gray-500 mt-2">Experience Match: <span className="font-medium">{result.experience_match}</span></p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow p-6 space-y-4">
        <h2 className="font-semibold text-lg">Skill Match</h2>
        <SkillMatchChart matched={result.matched_skills} missing={result.missing_keywords} />
        <div className="grid grid-cols-2 gap-4 mt-2">
          <div>
            <p className="text-sm font-medium text-green-600 mb-1">Matched Skills</p>
            <div className="flex flex-wrap gap-1">
              {result.matched_skills.map((s) => (
                <span key={s} className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-red-500 mb-1">Missing Keywords</p>
            <div className="flex flex-wrap gap-1">
              {result.missing_keywords.map((s) => (
                <span key={s} className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {result.formatting_issues.length > 0 && (
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="font-semibold text-lg mb-2">Formatting Issues</h2>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
            {result.formatting_issues.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="font-semibold text-lg mb-2">Suggestions</h2>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
          {result.improvement_suggestions.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => router.push(`/improve?resumeId=${resumeId}&jdId=${jdId}`)}
          className="flex-1 py-3 bg-brand text-white font-semibold rounded-xl hover:bg-brand-dark transition-colors"
        >
          Improve Resume with AI
        </button>
        <button
          onClick={() => router.push(`/recommend?resumeId=${resumeId}&jdId=${jdId}`)}
          className="flex-1 py-3 border border-brand text-brand font-semibold rounded-xl hover:bg-indigo-50 transition-colors"
        >
          Location Recommendations
        </button>
      </div>
    </div>
  );
}
