import { GetObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { s3Client } from "./s3.config"

export function extractBucketAndKey(url: string) {
  try {
    const { hostname, pathname } = new URL(url)
    const bucket = hostname.split(".")[0]
    const key = pathname.startsWith("/") ? pathname.slice(1) : pathname
    return { bucket, key }
  } catch (error) {
    console.error("Error extracting bucket and key:", error)
    throw new Error("Invalid URL format")
  }
}

export async function generateSignedUrlFromRawUrl(url: string) {
  try {
    const { bucket, key } = extractBucketAndKey(url)
    const command = new GetObjectCommand({ Bucket: bucket, Key: key })
    return await getSignedUrl(s3Client, command, { expiresIn: 3600 })
  } catch (error) {
    console.error("Error generating signed URL:", error)
    throw error
  }
}
