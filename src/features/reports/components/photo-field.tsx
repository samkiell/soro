"use client";

import { useState, type DragEvent } from "react";
import { Camera, ImagePlus, UploadCloud, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ACCEPTED_PHOTO_TYPES, formatBytes, MAX_PHOTO_BYTES } from "@/lib/storage/image";
import { cn } from "@/lib/utils";

export type PhotoState =
  | { status: "none" }
  | {
      status: "selected";
      file: File;
      previewUrl: string;
      /** Set once the upload succeeds, so a retry doesn't upload twice. */
      photoKey?: string;
      error?: string;
    };

type PhotoFieldProps = {
  photo: PhotoState;
  disabled: boolean;
  onSelect: (file: File) => void;
  onRemove: () => void;
  onSubmitWithoutPhoto: () => void;
};

export function PhotoField({
  photo,
  disabled,
  onSelect,
  onRemove,
  onSubmitWithoutPhoto,
}: PhotoFieldProps) {
  const [isDragging, setIsDragging] = useState(false);
  const error = photo.status === "selected" ? photo.error : undefined;

  function handleDragOver(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragging(true);
  }

  function handleDragLeave(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }

  function handleDrop(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (disabled) return;

    const files = e.dataTransfer?.files;
    if (files && files.length > 0) {
      onSelect(files[0]);
    }
  }

  return (
    <div className="flex flex-col gap-2" role="group" aria-labelledby="photo-label">
      <div className="flex items-center justify-between">
        <label id="photo-label" className="text-sm font-bold text-ink">
          Photo Evidence <span className="font-normal text-text-muted">(optional)</span>
        </label>
        <span className="text-xs text-[#5B6885]">Max {formatBytes(MAX_PHOTO_BYTES)}</span>
      </div>

      <p id="photo-hint" className="text-xs text-text-secondary leading-relaxed">
        Only capture a photo if it was completely safe to do so. Formats: JPEG, PNG, or WebP.
      </p>

      {photo.status === "none" ? (
        <label
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "group relative flex min-h-[140px] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition-all duration-200",
            isDragging
              ? "border-[#1A56C8] bg-[#E3EDFF]/50 scale-[1.01]"
              : "border-[#DCE4F3] bg-white hover:border-[#1A56C8]/60 hover:bg-[#F4F7FC]/70",
            disabled && "pointer-events-none opacity-60"
          )}
        >
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-2xl transition-colors",
              isDragging
                ? "bg-[#1A56C8] text-white"
                : "bg-[#E3EDFF] text-[#1A56C8] group-hover:bg-[#1A56C8] group-hover:text-white"
            )}
          >
            <UploadCloud className="h-6 w-6 transition-transform group-hover:scale-110" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-0.5">
            <strong className="text-sm font-bold text-ink">
              {isDragging ? "Drop your photo here" : "Click to upload or drag and drop"}
            </strong>
            <small className="text-xs text-[#5B6885]">
              PNG, JPG or WebP up to {formatBytes(MAX_PHOTO_BYTES)}
            </small>
          </div>

          <input
            type="file"
            accept={ACCEPTED_PHOTO_TYPES}
            disabled={disabled}
            aria-describedby="photo-hint"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onSelect(file);
            }}
          />
        </label>
      ) : (
        <div className="flex items-center gap-4 rounded-2xl border border-[#DCE4F3] bg-white p-3.5 shadow-xs">
          {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */}
          <img
            src={photo.previewUrl}
            alt="Preview of selected evidence"
            className="h-16 w-16 shrink-0 rounded-xl object-cover border border-[#DCE4F3]"
          />
          <div className="min-w-0 flex-1 text-sm">
            <p className="truncate font-bold text-ink">{photo.file.name}</p>
            <div className="flex items-center gap-2 text-xs text-[#5B6885]">
              <span>{formatBytes(photo.file.size)}</span>
              <span>•</span>
              <span className="font-semibold text-[#15803D]">
                {photo.photoKey ? "Ready & verified" : "Selected"}
              </span>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onRemove}
            disabled={disabled}
            aria-label="Remove photo"
            className="rounded-xl text-[#5B6885] hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50/70 p-3.5 text-xs text-ink"
        >
          <p className="font-semibold text-danger">{error}</p>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onRemove}
              disabled={disabled}
              className="text-xs"
            >
              Remove photo
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onSubmitWithoutPhoto}
              disabled={disabled}
              className="text-xs font-semibold text-brand underline"
            >
              Submit report without photo
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
