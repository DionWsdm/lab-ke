export function cloudinaryAsset(fileUrl: string): { publicId: string; resourceType: "image" | "video" | "raw"; type: string } | null {
  if (fileUrl.startsWith("/") && !fileUrl.startsWith("//")) return null;
  const url = new URL(fileUrl);
  if (url.hostname !== "res.cloudinary.com") throw new Error("Unsupported Cloudinary URL");
  const parts = url.pathname.split("/").filter(Boolean);
  const resourceType = parts[1];
  if (!["image", "video", "raw"].includes(resourceType)) throw new Error("Invalid Cloudinary resource type");
  const type = parts[2];
  const version = parts.findIndex((part, index) => index >= 3 && /^v\d+$/.test(part));
  const path = parts.slice(version >= 0 ? version + 1 : 3).join("/");
  let publicId = decodeURIComponent(path);
  if (resourceType !== "raw") publicId = publicId.replace(/\.[^/.]+$/, "");
  if (!publicId) throw new Error("Missing Cloudinary public_id");
  return { publicId, resourceType: resourceType as "image" | "video" | "raw", type };
}
