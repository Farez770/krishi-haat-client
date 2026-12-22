// Shared image validation and upload helper for dashboard forms.
// The actual ImgBB request happens on the Next.js server (see
// src/app/api/uploads/image/route.ts) so the API key stays server-only.

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

const ALLOWED_IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

export function validateImageFile(file: File): string | null {
  const extension = file.name.includes(".")
    ? file.name.slice(file.name.lastIndexOf(".")).toLowerCase()
    : "";

  const typeAllowed = (ALLOWED_IMAGE_TYPES as readonly string[]).includes(
    file.type,
  );
  // Some browsers leave the MIME type empty; fall back to the extension.
  const extensionAllowedWhenTypeMissing =
    file.type === "" && ALLOWED_IMAGE_EXTENSIONS.includes(extension);

  if (!typeAllowed && !extensionAllowedWhenTypeMissing) {
    return "Image must be a JPG, PNG, or WebP file.";
  }

  if (file.size === 0) {
    return "Please choose a valid image file.";
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return "Image must be 5 MB or smaller.";
  }

  return null;
}

export async function uploadImage(file: File, purpose?: "profile"): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);

  let response: Response;

  try {
    response = await fetch(purpose === "profile" ? "/api/uploads/image?purpose=profile" : "/api/uploads/image", {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new Error("Could not upload the image. Please check your connection and try again.");
  }

  const data = (await response.json().catch(() => null)) as
    | { url?: string; message?: string }
    | null;

  if (!response.ok) {
    throw new Error(data?.message || "Could not upload the image. Please try again.");
  }

  if (!data?.url) {
    throw new Error("Upload did not return an image URL.");
  }

  return data.url;
}
