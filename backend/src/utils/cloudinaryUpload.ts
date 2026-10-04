import { cloudinary } from "../config/cloudinary";

export async function uploadBufferToCloudinary(
  buffer: Buffer,
  folder: string,
  publicId?: string
): Promise<{ secure_url: string; public_id: string }> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, public_id: publicId, resource_type: "image" },
      (err, result) => {
        if (err) return reject(err);
        if (!result) return reject(new Error("Cloudinary upload returned no result"));
        resolve({ secure_url: result.secure_url, public_id: result.public_id });
      }
    );
    stream.end(buffer);
  });
}

export async function deleteFromCloudinary(publicId: string): Promise<void> {
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (e) {
    console.warn("[cloudinary] destroy failed", publicId, e);
  }
}
