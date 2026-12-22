"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@heroui/react";
import { FiUploadCloud, FiX } from "react-icons/fi";
import ProfileAvatar from "@/components/profile-avatar";
import { ALLOWED_IMAGE_TYPES, validateImageFile } from "@/lib/upload-image";

export default function ProfilePhotoPicker({ name, image, disabled, onChange }: {
  name?: string | null;
  image?: string | null;
  disabled: boolean;
  onChange: (file: File | null) => void;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [selection, setSelection] = useState<{ preview: string; filename: string } | null>(null);
  const preview = selection?.preview;
  const [error, setError] = useState("");

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  function select(file?: File) {
    if (!file) return;
    const error = validateImageFile(file);
    setError(error ?? "");
    if (error) {
      if (input.current) input.current.value = "";
      return;
    }
    onChange(file);
    setSelection({ preview: URL.createObjectURL(file), filename: file.name });
  }

  function remove() {
    onChange(null);
    setSelection(null);
    setError("");
    if (input.current) input.current.value = "";
  }

  return (
    <div className="space-y-2 rounded-xl border border-green-100 bg-green-50/40 p-3 sm:p-4">
      <div className="flex items-start gap-3 sm:gap-4">
        <ProfileAvatar size="lg" name={name} image={preview || image} />
        <div className="min-w-0 flex-1 space-y-2">
          <p className="text-sm font-semibold text-green-950">Profile photo (optional)</p>
          <p id={`${id}-formats`} className="text-xs text-gray-600">JPG, PNG, or WebP up to 5 MB</p>
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={input}
              type="file"
              accept={ALLOWED_IMAGE_TYPES.join(",")}
              disabled={disabled}
              onChange={(event) => select(event.target.files?.[0])}
              hidden
            />
            <Button
              type="button"
              size="sm"
              isDisabled={disabled}
              aria-describedby={error ? `${id}-formats ${id}-error` : `${id}-formats`}
              onPress={() => input.current?.click()}
              className="bg-green-800 font-semibold text-white hover:bg-green-900"
            >
              <FiUploadCloud aria-hidden /> {preview || image ? "Change Photo" : "Choose Photo"}
            </Button>
            {selection && (
              <Button type="button" size="sm" variant="ghost" isDisabled={disabled} onPress={remove}>
                <FiX aria-hidden /> Remove Photo
              </Button>
            )}
          </div>
          {selection && (
            <p className="break-all text-xs font-medium text-green-900" aria-live="polite">
              {selection.filename}
            </p>
          )}
        </div>
      </div>
      {error && <p id={`${id}-error`} role="alert" className="text-xs text-red-700">{error}</p>}
    </div>
  );
}
