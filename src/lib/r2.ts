import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { nanoid } from "nanoid";

export const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID || "mock-r2-access-key",
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "mock-r2-secret-key",
  },
});

export async function getUploadUrl(userId: string, filename: string) {
  const ext = filename.split(".").pop();
  const key = `${userId}/${nanoid()}.${ext}`;

  const url = await getSignedUrl(
    r2,
    new PutObjectCommand({ Bucket: process.env.R2_BUCKET || "mock-bucket", Key: key }),
    { expiresIn: 300 } // 5 min to upload
  );

  return { url, key };
}

export async function getPhotoUrl(key: string) {
  // Use public domain if available, otherwise generate signed read URL
  if (process.env.NEXT_PUBLIC_R2_PUBLIC_URL) {
    return `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${key}`;
  }

  return await getSignedUrl(
    r2,
    new GetObjectCommand({ Bucket: process.env.R2_BUCKET || "mock-bucket", Key: key }),
    { expiresIn: 3600 }
  );
}

export async function deletePhoto(key: string) {
  await r2.send(new DeleteObjectCommand({ Bucket: process.env.R2_BUCKET || "mock-bucket", Key: key }));
}
