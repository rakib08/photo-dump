// app/api/blob/upload/route.ts
import { NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { list } from "@vercel/blob";

export async function GET() {
  const { blobs } = await list(); // uses BLOB_READ_WRITE_TOKEN
  // newest first
  blobs.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
  return Response.json({ blobs });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as HandleUploadBody;

  try {
    const json = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname /*, clientPayload */) => {
        // limit to images; add random suffix to avoid collisions
        return {
          allowedContentTypes: ["image/jpeg", "image/png", "image/webp", "image/heic"],
          addRandomSuffix: true,
          tokenPayload: JSON.stringify({ email: session.user?.email ?? "unknown" }),
        };
      },
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        // Here you could log uploader/email, or write to a DB later
        console.log("blob upload completed", blob.url, tokenPayload);
      },
    });
    return NextResponse.json(json);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
