import { NextResponse } from "next/server";
import { EVENT_CONFIG } from "@/lib/event-config";
import {
  destroyCloudinaryResource,
  fetchTaggedGalleryPhotos,
  type MediaResourceType,
} from "@/lib/cloudinary";
import { verifyAdminPinHeader } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tag = searchParams.get("tag")?.trim() || EVENT_CONFIG.cloudinaryTag;

  const result = await fetchTaggedGalleryPhotos(tag);

  return NextResponse.json(
    {
      configured: result.configured,
      tag,
      photos: result.photos,
      error: result.error,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}

export async function DELETE(request: Request) {
  const authError = verifyAdminPinHeader(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const body = (await request.json().catch(() => ({}))) as {
      publicId?: string;
      resourceType?: string;
    };

    const publicId = (body.publicId ?? searchParams.get("publicId") ?? "").trim();
    const rawType = (
      body.resourceType ??
      searchParams.get("resourceType") ??
      "image"
    )
      .trim()
      .toLowerCase();

    if (!publicId) {
      return NextResponse.json(
        { error: "Missing required field: publicId" },
        { status: 400 }
      );
    }

    if (rawType !== "image" && rawType !== "video") {
      return NextResponse.json(
        { error: "resourceType must be 'image' or 'video'." },
        { status: 400 }
      );
    }

    const resourceType: MediaResourceType = rawType;
    const deletion = await destroyCloudinaryResource(publicId, resourceType);

    if (!deletion.ok) {
      return NextResponse.json(
        { error: deletion.error || "Failed to delete media from Cloudinary." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      deleted: true,
      publicId,
      resourceType,
      result: deletion.result,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to delete media right now." },
      { status: 500 }
    );
  }
}
