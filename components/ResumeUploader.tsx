"use client";
import { useRef, useState } from "react";

interface Props {
  onUpload: (file: File) => void;
  loading?: boolean;
}

export default function ResumeUploader({ onUpload, loading }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState("");

  const handle = (file: File) => {
    setFileName(file.name);
    onUpload(file);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Upload resume — click or drag and drop"
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) handle(f); }}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
      className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors
        ${dragging ? "border-brand bg-indigo-50" : "border-gray-300 hover:border-brand"}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handle(f); }}
      />
      {loading ? (
        <p className="text-gray-500">Uploading...</p>
      ) : fileName ? (
        <p className="text-green-600 font-medium">{fileName} — ready</p>
      ) : (
        <>
          <p className="text-gray-500 font-medium">Drop your resume here</p>
          <p className="text-sm text-gray-400 mt-1">PDF or DOCX</p>
        </>
      )}
    </div>
  );
}
