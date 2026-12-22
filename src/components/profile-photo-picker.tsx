"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@heroui/react";
import { FiUploadCloud, FiX } from "react-icons/fi";
import ProfileAvatar from "@/components/profile-avatar";
import { ALLOWED_IMAGE_TYPES, validateImageFile } from "@/lib/upload-image";

export default function ProfilePhotoPicker({ name, image, disabled, onChange, centered = false }: {
  name?: string | null;
  image?: string | null;
  disabled: boolean;
  onChange: (file: File | null) => void;
  centered?: boolean;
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
    <div className={`space-y-3 rounded-xl border border-green-200 bg-green-50/50 ${centered ? "px-3 py-6 text-center sm:p-7" : "p-3 sm:p-4"}`}>
      <div className={`flex gap-4 ${centered ? "flex-col items-center" : "items-start"}`}>
        <ProfileAvatar size="lg" largePreview={centered} name={name} image={preview || image} />
        <div className="min-w-0 max-w-full flex-1 space-y-2">
          <p className="text-sm font-semibold text-green-950">Profile photo (optional)</p>
          <p id={`${id}-formats`} className="text-sm leading-5 text-gray-700">JPG, PNG, or WebP up to 5 MB</p>
          <div className={`flex flex-wrap items-center gap-2 ${centered ? "justify-center pt-1" : ""}`}>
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
              className="min-h-10 bg-green-800 px-3 font-semibold text-white hover:bg-green-900"
            >
              <FiUploadCloud aria-hidden /> {preview || image ? "Change Photo" : "Choose Photo"}
            </Button>
            {selection && (
              <Button type="button" size="sm" variant="ghost" isDisabled={disabled} onPress={remove} className="min-h-10 border-green-300 px-3 font-semibold text-green-950 hover:bg-green-100">
                <FiX aria-hidden /> Remove Photo
              </Button>
            )}
          </div>
          {selection && (
            <p className="break-all text-sm font-medium text-green-900" aria-live="polite">
              {selection.filename}
            </p>
          )}
        </div>
      </div>
      {error && <p id={`${id}-error`} role="alert" className="text-sm text-red-800">{error}</p>}
    </div>
  );
}
