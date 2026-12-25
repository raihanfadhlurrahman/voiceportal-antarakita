import { issueSignedToken } from "@vercel/blob";
import {
  handleUploadPresigned,
  type HandleUploadPresignedBody,
} from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { ALLOWED_AUDIO_MIME_TYPES, MAX_AUDIO_SIZE_BYTES } from "@/lib/constants";

export async function POST(request: Request): Promise<NextResponse> {
  const body = (await request.json()) as HandleUploadPresignedBody;

  try {
    const jsonResponse = await handleUploadPresigned({
      body,
      request,
      getSignedToken: async (pathname) => {
        const token = await issueSignedToken({
          pathname,
          operations: ["put"],
          allowedContentTypes: [...ALLOWED_AUDIO_MIME_TYPES],
          maximumSizeInBytes: MAX_AUDIO_SIZE_BYTES,
        });

        return {
          token,
          urlOptions: {
            allowedContentTypes: [...ALLOWED_AUDIO_MIME_TYPES],
            maximumSizeInBytes: MAX_AUDIO_SIZE_BYTES,
            addRandomSuffix: true,
          },
        };
      },
      onUploadCompleted: async () => {
        // Metadata submission disimpan lewat POST /api/submissions setelah URL diterima browser.
      },
    });

    return NextResponse.json(jsonResponse);
  } catch (error) {
    console.error("POST /api/blob/upload error:", error);
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 }
    );
  }
}
