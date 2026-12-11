import crypto from "crypto";
import { EVENT_CONFIG } from "@/lib/event-config";

export type PhotoCategory = "Puja" | "Family" | "Decor" | "Feast" | "General";

export type MediaResourceType = "image" | "video";

export interface GalleryPhoto {
  id: string;
  publicId: string;
  resourceType: MediaResourceType;
  src: string;
  srcSet?: string;
  posterUrl?: string;
  fullUrl: string;
  downloadUrl: string;
  width: number;
  height: number;
  caption: string;
  category: PhotoCategory;
  tags: string[];
  createdAt: string;
  isDemo?: boolean;
}

export interface GuestBlessing {
  id: string;
  publicId?: string;
  name: string;
  relation: string;
  message: string;
  createdAt: string;
}

interface CloudinaryResource {
  asset_id: string;
  public_id: string;
  format?: string;
  version?: number;
  width?: number;
  height?: number;
  created_at: string;
  secure_url: string;
  tags?: string[];
  context?: {
    custom?: Record<string, string>;
  };
}

const VALID_CATEGORIES = new Set<PhotoCategory>([
  "Puja",
  "Family",
  "Decor",
  "Feast",
  "General",
]);

function getCloudinaryCredentials() {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() || "";
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim() || "";
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim() || "";

  const isPlaceholder =
    !cloudName ||
    !apiKey ||
    !apiSecret ||
    cloudName === "your_cloud_name" ||
    apiKey === "your_api_key" ||
    apiSecret === "your_api_secret";

  return {
    configured: !isPlaceholder,
    cloudName,
    apiKey,
    apiSecret,
  };
}

export function isCloudinaryReady(): boolean {
  return getCloudinaryCredentials().configured;
}

function normalizeCategory(rawCategory?: string, tags: string[] = []): PhotoCategory {
  if (rawCategory) {
    const formatted =
      rawCategory.charAt(0).toUpperCase() + rawCategory.slice(1).toLowerCase();
    if (VALID_CATEGORIES.has(formatted as PhotoCategory)) {
      return formatted as PhotoCategory;
    }
  }

  for (const tag of tags) {
    const formatted = tag.charAt(0).toUpperCase() + tag.slice(1).toLowerCase();
    if (VALID_CATEGORIES.has(formatted as PhotoCategory)) {
      return formatted as PhotoCategory;
    }
  }

  return "General";
}

function buildTransformUrl(
  cloudName: string,
  publicId: string,
  transform: string,
  format = "jpg",
  resourceType: MediaResourceType = "image"
): string {
  const safePublicId = publicId
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `https://res.cloudinary.com/${encodeURIComponent(
    cloudName
  )}/${resourceType}/upload/${transform}/${safePublicId}.${format}`;
}

export const DEMO_PHOTOS: GalleryPhoto[] = [
  {
    id: "demo-1",
    publicId: "demo/kalash-puja",
    resourceType: "image",
    src: "/demo/kalash-puja.svg",
    fullUrl: "/demo/kalash-puja.svg",
    downloadUrl: "/demo/kalash-puja.svg",
    width: 800,
    height: 600,
    caption: "Sacred Kalash Sthapana at the threshold",
    category: "Puja",
    tags: ["grih-pravesh", "puja"],
    createdAt: "2026-12-10T09:15:00.000Z",
    isDemo: true,
  },
  {
    id: "demo-2",
    publicId: "demo/marigold-decor",
    resourceType: "image",
    src: "/demo/marigold-decor.svg",
    fullUrl: "/demo/marigold-decor.svg",
    downloadUrl: "/demo/marigold-decor.svg",
    width: 800,
    height: 950,
    caption: "Fresh marigold toran and traditional diya decor",
    category: "Decor",
    tags: ["grih-pravesh", "decor"],
    createdAt: "2026-12-10T08:45:00.000Z",
    isDemo: true,
  },
  {
    id: "demo-3",
    publicId: "demo/havan-blessing",
    resourceType: "image",
    src: "/demo/havan-blessing.svg",
    fullUrl: "/demo/havan-blessing.svg",
    downloadUrl: "/demo/havan-blessing.svg",
    width: 800,
    height: 620,
    caption: "Pavitra Havan & Purnahuti ceremony",
    category: "Puja",
    tags: ["grih-pravesh", "puja"],
    createdAt: "2026-12-10T11:00:00.000Z",
    isDemo: true,
  },
  {
    id: "demo-4",
    publicId: "demo/family-portrait",
    resourceType: "image",
    src: "/demo/family-portrait.svg",
    fullUrl: "/demo/family-portrait.svg",
    downloadUrl: "/demo/family-portrait.svg",
    width: 800,
    height: 720,
    caption: "Warm family smiles welcoming guests home",
    category: "Family",
    tags: ["grih-pravesh", "family"],
    createdAt: "2026-12-10T10:30:00.000Z",
    isDemo: true,
  },
  {
    id: "demo-5",
    publicId: "demo/family-prasad",
    resourceType: "image",
    src: "/demo/family-prasad.svg",
    fullUrl: "/demo/family-prasad.svg",
    downloadUrl: "/demo/family-prasad.svg",
    width: 800,
    height: 660,
    caption: "Traditional Maha Prasad & festive sweets",
    category: "Feast",
    tags: ["grih-pravesh", "feast"],
    createdAt: "2026-12-10T13:15:00.000Z",
    isDemo: true,
  },
];

async function fetchResourcesByType(
  cloudName: string,
  authHeader: string,
  tag: string,
  resourceType: MediaResourceType
): Promise<{ items: GalleryPhoto[]; error?: string }> {
  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    cloudName
  )}/resources/${resourceType}/tags/${encodeURIComponent(tag)}?context=true&tags=true&max_results=100`;

  try {
    const res = await fetch(endpoint, {
      headers: {
        Authorization: `Basic ${authHeader}`,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      const errorText = await res.text();
      return {
        items: [],
        error: `Cloudinary ${resourceType} API error (${res.status}): ${errorText}`,
      };
    }

    const data = (await res.json()) as { resources?: CloudinaryResource[] };
    const resources = data.resources ?? [];

    const items: GalleryPhoto[] = resources.map((item) => {
      const custom = item.context?.custom ?? {};
      const defaultFormat = resourceType === "video" ? "mp4" : "jpg";
      const format = item.format || defaultFormat;
      const tags = item.tags ?? [];
      const category = normalizeCategory(custom.category, tags);
      const caption =
        custom.caption ||
        custom.alt ||
        (resourceType === "video" ? "Grih Pravesh Video" : "Grih Pravesh Moment");
      const filename = `${item.public_id.split("/").pop() || "grih-pravesh"}.${format}`;
      const safeAttachmentName = encodeURIComponent(
        filename.replace(/[^a-zA-Z0-9._-]/g, "_")
      );

      if (resourceType === "video") {
        return {
          id: item.asset_id || item.public_id,
          publicId: item.public_id,
          resourceType: "video",
          src: buildTransformUrl(
            cloudName,
            item.public_id,
            "f_auto,q_auto,w_800,c_limit",
            format,
            "video"
          ),
          posterUrl: buildTransformUrl(
            cloudName,
            item.public_id,
            "f_auto,q_auto,w_800,so_auto",
            "jpg",
            "video"
          ),
          fullUrl: buildTransformUrl(
            cloudName,
            item.public_id,
            "f_auto,q_auto,w_1600,c_limit",
            format,
            "video"
          ),
          downloadUrl: buildTransformUrl(
            cloudName,
            item.public_id,
            `fl_attachment:${safeAttachmentName}`,
            format,
            "video"
          ),
          width: item.width || 1280,
          height: item.height || 720,
          caption,
          category,
          tags,
          createdAt: item.created_at,
        };
      }

      return {
        id: item.asset_id || item.public_id,
        publicId: item.public_id,
        resourceType: "image",
        src: buildTransformUrl(
          cloudName,
          item.public_id,
          "f_auto,q_auto,w_800,c_limit",
          format,
          "image"
        ),
        srcSet: [
          `${buildTransformUrl(cloudName, item.public_id, "f_auto,q_auto,w_400,c_limit", format, "image")} 400w`,
          `${buildTransformUrl(cloudName, item.public_id, "f_auto,q_auto,w_800,c_limit", format, "image")} 800w`,
          `${buildTransformUrl(cloudName, item.public_id, "f_auto,q_auto,w_1200,c_limit", format, "image")} 1200w`,
        ].join(", "),
        fullUrl: buildTransformUrl(
          cloudName,
          item.public_id,
          "f_auto,q_auto,w_1800,c_limit",
          format,
          "image"
        ),
        downloadUrl: buildTransformUrl(
          cloudName,
          item.public_id,
          `fl_attachment:${safeAttachmentName}`,
          format,
          "image"
        ),
        width: item.width || 1200,
        height: item.height || 900,
        caption,
        category,
        tags,
        createdAt: item.created_at,
      };
    });

    return { items };
  } catch (error) {
    return {
      items: [],
      error: error instanceof Error ? error.message : `Failed to fetch ${resourceType}s`,
    };
  }
}

export async function fetchTaggedGalleryPhotos(
  tag = EVENT_CONFIG.cloudinaryTag
): Promise<{ configured: boolean; photos: GalleryPhoto[]; error?: string }> {
  const { configured, cloudName, apiKey, apiSecret } = getCloudinaryCredentials();

  if (!configured) {
    return {
      configured: false,
      photos: DEMO_PHOTOS,
    };
  }

  const authHeader = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");
  const [imageResult, videoResult] = await Promise.all([
    fetchResourcesByType(cloudName, authHeader, tag, "image"),
    fetchResourcesByType(cloudName, authHeader, tag, "video"),
  ]);

  const photos = [...imageResult.items, ...videoResult.items].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const errors = [imageResult.error, videoResult.error].filter(Boolean);
  const error =
    photos.length === 0 && errors.length > 0 ? errors.join(" | ") : undefined;

  return {
    configured: true,
    photos,
    error,
  };
}

function escapeCloudinaryContextValue(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(/=/g, "\\=");
}

export async function fetchCloudinaryBlessings(): Promise<GuestBlessing[] | null> {
  const { configured, cloudName, apiKey, apiSecret } = getCloudinaryCredentials();
  if (!configured) return null;

  const authHeader = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");
  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    cloudName
  )}/resources/image/tags/${encodeURIComponent(
    EVENT_CONFIG.blessingTag
  )}?context=true&max_results=100`;

  const res = await fetch(endpoint, {
    headers: { Authorization: `Basic ${authHeader}` },
    cache: "no-store",
  });

  if (!res.ok) return null;

  const data = (await res.json()) as { resources?: CloudinaryResource[] };
  const resources = data.resources ?? [];

  return resources
    .map((item) => {
      const custom = item.context?.custom ?? {};
      return {
        id: item.asset_id || item.public_id,
        publicId: item.public_id,
        name: custom.name || "Well-wisher",
        relation: custom.relation || "",
        message: custom.message || "",
        createdAt: custom.createdAt || item.created_at,
      };
    })
    .filter((b) => b.message.trim().length > 0)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

// 1x1 transparent PNG used to persist guest blessing metadata in Cloudinary context
const PIXEL_PNG_DATA_URI =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

export async function saveCloudinaryBlessing(
  blessing: Omit<GuestBlessing, "id">
): Promise<GuestBlessing | null> {
  const { configured, cloudName, apiKey, apiSecret } = getCloudinaryCredentials();
  if (!configured) return null;

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const contextString = [
    `name=${escapeCloudinaryContextValue(blessing.name)}`,
    `relation=${escapeCloudinaryContextValue(blessing.relation)}`,
    `message=${escapeCloudinaryContextValue(blessing.message)}`,
    `createdAt=${escapeCloudinaryContextValue(blessing.createdAt)}`,
  ].join("|");

  const folder = "grih-pravesh-blessings";
  const tags = EVENT_CONFIG.blessingTag;

  // Cloudinary signature requires alphabetical parameter ordering
  const paramsToSign = `context=${contextString}&folder=${folder}&tags=${tags}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash("sha1").update(paramsToSign).digest("hex");

  const formData = new FormData();
  formData.append("file", PIXEL_PNG_DATA_URI);
  formData.append("api_key", apiKey);
  formData.append("timestamp", timestamp);
  formData.append("signature", signature);
  formData.append("folder", folder);
  formData.append("tags", tags);
  formData.append("context", contextString);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!res.ok) return null;

  const uploaded = (await res.json()) as { asset_id?: string; public_id?: string };
  return {
    id: uploaded.asset_id || uploaded.public_id || `cld-${Date.now()}`,
    publicId: uploaded.public_id,
    ...blessing,
  };
}

export async function destroyCloudinaryResource(
  publicId: string,
  resourceType: MediaResourceType = "image"
): Promise<{ ok: boolean; result?: string; error?: string }> {
  const { configured, cloudName, apiKey, apiSecret } = getCloudinaryCredentials();
  if (!configured) {
    return { ok: false, error: "Cloudinary credentials are not configured." };
  }

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const invalidate = "true";
  const paramsToSign = `invalidate=${invalidate}&public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash("sha1").update(paramsToSign).digest("hex");

  const formData = new FormData();
  formData.append("public_id", publicId);
  formData.append("invalidate", invalidate);
  formData.append("api_key", apiKey);
  formData.append("timestamp", timestamp);
  formData.append("signature", signature);

  try {
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(
        cloudName
      )}/${resourceType}/destroy`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = (await res.json()) as { result?: string; error?: { message?: string } };
    if (!res.ok) {
      return {
        ok: false,
        error: data.error?.message || `Cloudinary destroy failed (${res.status})`,
      };
    }

    if (data.result !== "ok" && data.result !== "not found") {
      return {
        ok: false,
        result: data.result,
        error: `Unexpected Cloudinary destroy result: ${data.result}`,
      };
    }

    return { ok: true, result: data.result };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error ? error.message : "Failed to delete from Cloudinary",
    };
  }
}
