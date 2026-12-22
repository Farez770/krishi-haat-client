import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth-server";
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES } from "@/lib/upload-image";

function jsonError(message: string, status: number) {
  return NextResponse.json({ message }, { status });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return jsonError("Please log in to continue.", 401);
  }

  const profileUpload = new URL(request.url).searchParams.get("purpose") === "profile";
  if (!profileUpload && user.role !== "admin" && !(user.role === "operator" && user.isVerified)) {
    return jsonError("Only admins and verified operators can upload images.", 403);
  }

  const apiKey = process.env.IMGBB_API_KEY;

  if (!apiKey) {
    return jsonError(
      "Image upload is not configured. Add IMGBB_API_KEY to the server environment and restart the app.",
      500,
    );
  }

  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return jsonError("Invalid upload request.", 400);
  }

  const file = formData.get("image");

  if (!file || typeof file === "string") {
    return jsonError("Please choose an image file.", 400);
  }

  if (!ALLOWED_IMAGE_TYPES.some((type) => type === file.type)) {
    return jsonError("Image must be a JPG, PNG, or WebP file.", 400);
  }

  if (file.size === 0) {
    return jsonError("Please choose a valid image file.", 400);
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return jsonError("Image must be 5 MB or smaller.", 400);
  }

  try {
    const bytes = await file.arrayBuffer();
    const uploadBody = new FormData();
    uploadBody.append(
      "image",
      new Blob([bytes], { type: file.type }),
      file.name || "image",
    );

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        body: uploadBody,
      },
    );

    const data = (await response.json().catch(() => null)) as
      | { success?: boolean; data?: { url?: string } }
      | null;

    const rawUrl = data?.data?.url;
    let imageUrl = "";

    if (typeof rawUrl === "string") {
      try {
        const parsed = new URL(rawUrl);
        if (parsed.protocol === "https:" || parsed.protocol === "http:") {
          imageUrl = parsed.toString();
        }
      } catch {
        imageUrl = "";
      }
    }

    if (!response.ok || !data?.success || !imageUrl) {
      return jsonError("Could not upload the image. Please try again.", 502);
    }

    return NextResponse.json({ url: imageUrl }, { status: 201 });
  } catch {
    return jsonError("Could not upload the image. Please try again.", 502);
  }
}
