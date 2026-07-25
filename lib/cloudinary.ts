import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import { error } from 'console';
import { resolve } from 'path';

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

export async function deleteFromCloud(fileUrl: string)
{
  try {
    await cloudinary.uploader
      .destroy(fileUrl, {
        resource_type: 'auto',
        invalidate: true,
      }).then(result => console.log(result));
  } catch (error) {
      throw (error);
  }
}

export async function deleteManyFromCloud(fileUrls: string[])
{
  try {
    await cloudinary.api
      .delete_resources(fileUrls, {
        resource_type: 'auto',
        invalidate: true,
      }).then(result => console.log(result));
  } catch (error) {
      throw (error);
  }
}

export default cloudinary;