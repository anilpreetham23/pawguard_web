"use client";

import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface UploadedPhoto {
  id: string;
  name: string;
  size: number;
  previewUrl: string;
}

interface PhotoUploadProps {
  photos: UploadedPhoto[];
  onChange: (photos: UploadedPhoto[]) => void;
  max?: number;
  error?: string;
}

const MAX_PHOTOS = 5;

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function PhotoUpload({
  photos,
  onChange,
  max = MAX_PHOTOS,
  error,
}: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const addFiles = (files: FileList | File[] | null) => {
    if (!files) return;
    const incoming = Array.from(files)
      .filter((file) => file.type.startsWith("image/"))
      .slice(0, max - photos.length)
      .map((file) => ({
        id: `${file.name}-${file.lastModified}-${file.size}`,
        name: file.name,
        size: file.size,
        previewUrl: URL.createObjectURL(file),
      }));
    if (incoming.length === 0) return;
    onChange([...photos, ...incoming]);
  };

  const removePhoto = (id: string) => {
    const photo = photos.find((p) => p.id === id);
    if (photo) URL.revokeObjectURL(photo.previewUrl);
    onChange(photos.filter((p) => p.id !== id));
  };

  const isFull = photos.length >= max;

  return (
    <div>
      <div
        className={cn(
          "rounded-2xl border-2 border-dashed p-6 transition-colors",
          isDragging
            ? "border-primary bg-primary/5"
            : "border-border bg-card"
        )}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (!isFull) addFiles(e.dataTransfer.files);
        }}
      >
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10">
            <ImagePlus className="size-6 text-primary" aria-hidden="true" />
          </div>
          <p className="mt-3 text-sm font-medium">
            {isFull
              ? `Maximum ${max} photos added`
              : "Drag & drop photos here"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {isFull
              ? "Remove a photo to add a new one."
              : `You can add up to ${max} photos (JPG, PNG or WebP).`}
          </p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={isFull}
            className={cn(
              "mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-input bg-background px-5 text-sm font-medium transition-colors",
              "hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              "disabled:pointer-events-none disabled:opacity-50"
            )}
          >
            <ImagePlus className="size-4" aria-hidden="true" />
            Browse files
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </div>
      </div>

      {photos.length > 0 && (
        <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {photos.map((photo) => (
            <li key={photo.id} className="group relative">
              <div className="relative aspect-square overflow-hidden rounded-xl border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.previewUrl}
                  alt={`Uploaded photo: ${photo.name}`}
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 truncate bg-black/50 px-2 py-1 text-[10px] text-white">
                  {formatSize(photo.size)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => removePhoto(photo.id)}
                aria-label={`Remove photo ${photo.name}`}
                className="absolute -right-1.5 -top-1.5 flex size-6 items-center justify-center rounded-full bg-destructive text-white shadow-sm transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && (
        <p className="mt-2 text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
