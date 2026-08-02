"use client";

import { useRef, useState } from "react";
import { FileText, Paperclip, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface AttachmentUploadProps {
  files: string[];
  onChange: (files: string[]) => void;
  error?: string;
}

const MAX_FILES = 3;

export default function AttachmentUpload({
  files,
  onChange,
  error,
}: AttachmentUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFiles = (list: FileList | null) => {
    if (!list) return;
    const names = Array.from(list)
      .slice(0, MAX_FILES - files.length)
      .map((file) => file.name);
    if (names.length === 0) return;
    onChange([...files, ...names]);
  };

  const removeFile = (name: string) => {
    onChange(files.filter((file) => file !== name));
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*,.pdf,.doc,.docx"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = "";
        }}
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
      />

      <div
        role="button"
        tabIndex={0}
        aria-label="Upload attachments"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors",
          "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          dragOver
            ? "border-cyan-500 bg-cyan-50"
            : "border-border hover:border-cyan-400/50 hover:bg-muted/30"
        )}
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-cyan-100 text-cyan-600">
          <Upload className="size-5" aria-hidden="true" />
        </span>
        <p className="mt-3 text-sm font-medium">
          Drag & drop or{" "}
          <span className="text-cyan-600 underline-offset-4 hover:underline">
            browse files
          </span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Images, PDFs, or documents · up to {MAX_FILES} files
        </p>
      </div>

      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((name) => (
            <li
              key={name}
              className="flex items-center gap-3 rounded-lg border bg-card px-3.5 py-2.5"
            >
              <FileText
                className="size-4 shrink-0 text-cyan-600"
                aria-hidden="true"
              />
              <span className="min-w-0 flex-1 truncate text-sm">{name}</span>
              <button
                type="button"
                onClick={() => removeFile(name)}
                aria-label={`Remove ${name}`}
                className="flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && (
        <p className="mt-1.5 text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Paperclip className="size-3.5" aria-hidden="true" />
        Attachments are optional and limited to {MAX_FILES} files.
      </p>
    </div>
  );
}
