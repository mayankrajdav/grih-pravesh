import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import {
  destroyCloudinaryResource,
  fetchCloudinaryBlessings,
  isCloudinaryReady,
  saveCloudinaryBlessing,
  type GuestBlessing,
} from "@/lib/cloudinary";
import { verifyAdminPinHeader } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

const BLESSINGS_FILE = path.join(process.cwd(), "data", "blessings.json");

// In-memory fallback when running in read-only serverless environments without Cloudinary
const memoryBlessings: GuestBlessing[] = [];

async function readLocalBlessings(): Promise<GuestBlessing[]> {
  try {
    const raw = await fs.readFile(BLESSINGS_FILE, "utf8");
    const parsed = JSON.parse(raw) as GuestBlessing[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalBlessings(blessings: GuestBlessing[]): Promise<void> {
  try {
    await fs.mkdir(path.dirname(BLESSINGS_FILE), { recursive: true });
    await fs.writeFile(BLESSINGS_FILE, JSON.stringify(blessings, null, 2), "utf8");
  } catch {
    // Ignore write failures on read-only serverless filesystems
  }
}

export async function GET() {
  const localBlessings = await readLocalBlessings();
  const cloudinaryBlessings = isCloudinaryReady()
    ? await fetchCloudinaryBlessings()
    : null;

  const combined = new Map<string, GuestBlessing>();
  for (const item of [...(cloudinaryBlessings ?? []), ...memoryBlessings, ...localBlessings]) {
    if (!combined.has(item.id)) {
      combined.set(item.id, item);
    }
  }

  const blessings = Array.from(combined.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return NextResponse.json(
    {
      blessings,
      storage: cloudinaryBlessings !== null ? "cloudinary" : "local-json",
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      relation?: string;
      message?: string;
    };

    const name = (body.name ?? "").trim().slice(0, 60);
    const relation = (body.relation ?? "").trim().slice(0, 50);
    const message = (body.message ?? "").trim().slice(0, 320);

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (message.length < 3) {
      return NextResponse.json(
        { error: "Please write a short blessing or wish." },
        { status: 400 }
      );
    }

    const createdAt = new Date().toISOString();
    let saved: GuestBlessing | null = null;

    if (isCloudinaryReady()) {
      saved = await saveCloudinaryBlessing({
        name,
        relation,
        message,
        createdAt,
      });
    }

    if (!saved) {
      saved = {
        id: `blessing-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name,
        relation,
        message,
        createdAt,
      };
      const existing = await readLocalBlessings();
      const updated = [saved, ...existing];
      await writeLocalBlessings(updated);
      memoryBlessings.unshift(saved);
    }

    return NextResponse.json({ blessing: saved }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to save blessing right now. Please try again." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const authError = verifyAdminPinHeader(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const body = (await request.json().catch(() => ({}))) as {
      id?: string;
      publicId?: string;
    };

    const id = (body.id ?? searchParams.get("id") ?? "").trim();
    const publicIdInput = (
      body.publicId ??
      searchParams.get("publicId") ??
      ""
    ).trim();

    if (!id && !publicIdInput) {
      return NextResponse.json(
        { error: "Missing required field: id or publicId" },
        { status: 400 }
      );
    }

    // Delete from Cloudinary if stored as a tagged Cloudinary context asset
    if (isCloudinaryReady()) {
      let targetPublicId = publicIdInput;
      if (!targetPublicId && id) {
        const cloudBlessings = await fetchCloudinaryBlessings();
        const match = cloudBlessings?.find(
          (item) => item.id === id || item.publicId === id
        );
        targetPublicId =
          match?.publicId || (id.includes("/") ? id : "");
      }

      if (targetPublicId) {
        const deletion = await destroyCloudinaryResource(targetPublicId, "image");
        if (!deletion.ok) {
          return NextResponse.json(
            {
              error:
                deletion.error || "Failed to delete blessing from Cloudinary.",
            },
            { status: 502 }
          );
        }
      }
    }

    // Remove from in-memory fallback list
    for (let i = memoryBlessings.length - 1; i >= 0; i--) {
      const item = memoryBlessings[i];
      if (
        (id && item.id === id) ||
        (publicIdInput && item.publicId === publicIdInput)
      ) {
        memoryBlessings.splice(i, 1);
      }
    }

    // Remove from local data/blessings.json if present
    const existingLocal = await readLocalBlessings();
    const filteredLocal = existingLocal.filter(
      (item) =>
        (!id || item.id !== id) &&
        (!publicIdInput || item.publicId !== publicIdInput)
    );
    if (filteredLocal.length !== existingLocal.length) {
      await writeLocalBlessings(filteredLocal);
    }

    return NextResponse.json({
      deleted: true,
      id: id || null,
      publicId: publicIdInput || null,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to delete blessing right now." },
      { status: 500 }
    );
  }
}
