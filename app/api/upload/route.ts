import { put } from "@vercel/blob";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 8 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const password = form.get("password");
    const project = form.get("project");
    const file = form.get("file");

    if (!process.env.UPLOAD_PAGE_PASSWORD || password !== process.env.UPLOAD_PAGE_PASSWORD) {
      return NextResponse.json({ error: "Incorrect upload password." }, { status: 401 });
    }
    if (project !== "Prime CFD" && project !== "DoraLens") {
      return NextResponse.json({ error: "Choose a valid project." }, { status: 400 });
    }
    if (!(file instanceof File) || !ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json({ error: "Upload a JPG, PNG or WebP image." }, { status: 400 });
    }
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "Image must be 8 MB or smaller." }, { status: 413 });
    }

    const extension = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
    const blob = await put(`temporary-portfolio/${project.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}.${extension}`, file, {
      access: "public",
      addRandomSuffix: true,
      contentType: file.type,
    });

    return NextResponse.json({ url: blob.url });
  } catch {
    return NextResponse.json({ error: "Upload failed. Please try again." }, { status: 500 });
  }
}
