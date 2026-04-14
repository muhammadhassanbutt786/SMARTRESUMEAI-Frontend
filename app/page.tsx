"use client";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import ResumeUploader from "@/components/ResumeUploader";
import AuthGuard from "@/components/AuthGuard";
import { uploadResume, submitJD } from "@/lib/api";

export default function HomePage() {
  const router = useRouter();
  const [jdText, setJdText] = useState("");
  const [resumeId, setResumeId] = useState("");
  const [jdId, setJdId] = useState("");

  const uploadMutation = useMutation({
    mutationFn: (file: File) => uploadResume(file),
    onSuccess: (res) => setResumeId(res.data.id),
  });

  const jdMutation = useMutation({
    mutationFn: () => submitJD(jdText),
    onSuccess: (res) => setJdId(res.data.id),
  });

  const canAnalyze = resumeId && jdId;

  return (
    <AuthGuard>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">Analyze Your Resume</h1>

        <section className="space-y-2">
          <h2 className="font-semibold text-lg">1. Upload Resume</h2>
          <ResumeUploader
            onUpload={(file) => uploadMutation.mutate(file)}
            loading={uploadMutation.isPending}
          />
          {uploadMutation.isError && (
            <p className="text-red-500 text-sm">Upload failed. Please try again.</p>
          )}
          {resumeId && <p className="text-green-600 text-sm">Resume saved ✓</p>}
        </section>

        <section className="space-y-2">
          <h2 className="font-semibold text-lg">2. Paste Job Description</h2>
          <textarea
            className="w-full border rounded-lg p-3 h-40 resize-none focus:outline-none focus:ring-2 focus:ring-brand"
            placeholder="Paste the job description here..."
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            aria-label="Job description"
          />
          <button
            onClick={() => jdMutation.mutate()}
            disabled={!jdText.trim() || jdMutation.isPending}
            className="px-4 py-2 bg-brand text-white rounded-lg disabled:opacity-50 hover:bg-brand-dark transition-colors"
          >
            {jdMutation.isPending ? "Saving..." : "Save JD"}
          </button>
          {jdId && <p className="text-green-600 text-sm">Job description saved ✓</p>}
        </section>

        <button
          disabled={!canAnalyze}
          onClick={() => router.push(`/analyze?resumeId=${resumeId}&jdId=${jdId}`)}
          className="w-full py-3 bg-brand text-white font-semibold rounded-xl disabled:opacity-40 hover:bg-brand-dark transition-colors"
        >
          Analyze Resume
        </button>
      </div>
    </AuthGuard>
  );
}
