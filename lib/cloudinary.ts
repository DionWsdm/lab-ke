import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import { cloudinaryAsset } from "@/lib/cloudinary-asset";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadToCloud(file: File, type: string) {
  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: `labke-${type}`,
            resource_type: 'auto',
          },
          (error, result) => {
            if (error) reject(error);
            else if (!result) reject(new Error('Upload failed: no result returned'));
            else resolve(result);
          }
        )
        .end(buffer);
    }) as UploadApiResponse;

    const fileUrl = result.secure_url;
    return fileUrl;

  } catch (error) {
    throw error;
  }
}

export async function deleteFromCloud(fileUrl: string) {
  const asset = cloudinaryAsset(fileUrl);
  if (!asset) return;
  const result = await cloudinary.uploader.destroy(asset.publicId, { resource_type: asset.resourceType, type: asset.type, invalidate: true });
  if (result.result !== "ok" && result.result !== "not found") throw new Error(`Cloudinary cleanup failed: ${result.result}`);
}

export async function deleteManyFromCloud(fileUrls: string[]) {
  // Bounded concurrency, all files are attempted even if one deletion fails.
  const urls = [...new Set(fileUrls)];
  const failures: unknown[] = [];
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(4, urls.length) }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      try { await deleteFromCloud(url); }
      catch (error) { failures.push(error); }
    }
  }));
  if (failures.length) throw new AggregateError(failures, "Some Cloudinary files could not be deleted");
}

export default cloudinary;