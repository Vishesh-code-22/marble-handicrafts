// lib/cloudinary/client.ts
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

export function validateImageFile(file: File): string | null {
    if (!ALLOWED_TYPES.includes(file.type))
        return "Use a JPG, PNG or WEBP image.";
    if (file.size > MAX_IMAGE_BYTES) return "Image is larger than 10 MB.";
    return null;
}

/** Uploads one image and returns its https URL. */
export async function uploadImage(file: File): Promise<string> {
    const signRes = await fetch("/api/admin/uploads/sign", { method: "POST" });
    if (!signRes.ok) throw new Error("Could not start the upload.");
    const { cloudName, apiKey, timestamp, folder, signature } =
        await signRes.json();

    const form = new FormData();
    form.append("file", file);
    form.append("api_key", apiKey);
    form.append("timestamp", String(timestamp));
    form.append("folder", folder);
    form.append("signature", signature);

    const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        { method: "POST", body: form },
    );
    if (!res.ok) throw new Error("Upload failed.");

    const data = await res.json();
    if (typeof data.secure_url !== "string") throw new Error("Upload failed.");
    return data.secure_url;
}
