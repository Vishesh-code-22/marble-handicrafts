// lib/cloudinary/server.ts
import "server-only";
import { createHash } from "node:crypto";

export const PRODUCT_IMAGE_FOLDER = "marble-handicrafts/products";

function getConfig() {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;
    if (!cloudName || !apiKey || !apiSecret) {
        throw new Error("Cloudinary environment variables are missing.");
    }
    return { cloudName, apiKey, apiSecret };
}

// Cloudinary signature: params sorted by key, joined as k=v&k=v, secret appended, SHA-1
function sign(params: Record<string, string | number>, apiSecret: string) {
    const toSign = Object.keys(params)
        .sort()
        .map((key) => `${key}=${params[key]}`)
        .join("&");
    return createHash("sha1")
        .update(toSign + apiSecret)
        .digest("hex");
}

const nowInSeconds = () => Math.floor(Date.now() / 1000);

/** Call from POST /api/admin/uploads/sign and return the result as JSON. */
export function createUploadSignature() {
    const { cloudName, apiKey, apiSecret } = getConfig();
    const timestamp = nowInSeconds();
    const folder = PRODUCT_IMAGE_FOLDER;
    return {
        cloudName,
        apiKey,
        timestamp,
        folder,
        signature: sign({ folder, timestamp }, apiSecret),
    };
}

/** "https://res.cloudinary.com/<cloud>/image/upload/v123/folder/name.jpg" -> "folder/name" */
export function getPublicIdFromUrl(url: string): string | null {
    try {
        const { cloudName } = getConfig();
        const { hostname, pathname } = new URL(url);
        if (hostname !== "res.cloudinary.com") return null;
        if (!pathname.startsWith(`/${cloudName}/`)) return null;
        const match = pathname.match(
            /\/image\/upload\/(?:v\d+\/)?(.+)\.[a-z0-9]+$/i,
        );
        return match ? decodeURIComponent(match[1]) : null;
    } catch {
        return null;
    }
}

export async function destroyImage(publicId: string): Promise<boolean> {
    const { cloudName, apiKey, apiSecret } = getConfig();
    const timestamp = nowInSeconds();
    const body = new URLSearchParams({
        public_id: publicId,
        timestamp: String(timestamp),
        api_key: apiKey,
        signature: sign({ public_id: publicId, timestamp }, apiSecret),
    });
    const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`,
        { method: "POST", body },
    );
    return res.ok;
}

/** For product update/delete handlers. URLs that aren't ours are ignored. Returns how many were deleted. */
export async function destroyImagesByUrl(urls: string[]): Promise<number> {
    const ids = urls
        .map(getPublicIdFromUrl)
        .filter((id): id is string => id !== null);
    const results = await Promise.allSettled(ids.map(destroyImage));
    return results.filter((r) => r.status === "fulfilled" && r.value).length;
}
