import axios from "axios";
import { getToken } from "./auth";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000",
});

// Attach JWT to every request
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Types
export interface ATSResult {
  ats_score: number;
  keyword_match_percentage: number;
  matched_skills: string[];
  missing_keywords: string[];
  experience_match: string;
  formatting_issues: string[];
  improvement_suggestions: string[];
}

export interface AnalysisResponse {
  id: string;
  resume_id: string;
  jd_id: string;
  ats_score: number;
  result_json: ATSResult;
  created_at: string;
}

export interface ImproveResponse {
  improved_summary: string;
  improved_bullets: string[];
  added_keywords: string[];
  changes_made: string[];
}

export interface LinkedInJob {
  title: string;
  keywords: string;
  url: string;
}

export interface RecommendResponse {
  location: string;
  trending_skills: string[];
  resume_tips: string[];
  recommended_format: string;
  job_market_insight: string;
  linkedin_job_searches: LinkedInJob[];
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export interface MeResponse {
  id: string;
  email: string;
  location: string | null;
  created_at: string;
}

// Auth
export const register = (email: string, password: string, location?: string) =>
  api.post<TokenResponse>("/auth/register", { email, password, location });

export const login = (email: string, password: string) =>
  api.post<TokenResponse>("/auth/login", { email, password });

export const getMe = () => api.get<MeResponse>("/auth/me");

// Resume
export const uploadResume = (file: File) => {
  const form = new FormData();
  form.append("file", file);
  return api.post("/resume/upload", form);
};

export const submitJD = (text: string) =>
  api.post(`/resume/jd?text=${encodeURIComponent(text)}`);

export const analyzeResume = (resumeId: string, jdId: string) =>
  api.post<AnalysisResponse>("/analyze-resume", { resume_id: resumeId, jd_id: jdId });

export const improveResume = (resumeId: string, jdId: string) =>
  api.post<ImproveResponse>("/improve-resume", { resume_id: resumeId, jd_id: jdId });

export const getRecommendations = (resumeId: string, jdId: string) =>
  api.post<RecommendResponse>("/recommend-resume-writer", {
    resume_id: resumeId,
    jd_id: jdId,
  });
