import {
    CreateMultipartUploadCommand,
    S3Client,
    UploadPartCommand,
    CompleteMultipartUploadCommand,
    AbortMultipartUploadCommand,
} from '@aws-sdk/client-s3';

interface UploadFileMultipartParams {
    file: File;
    s3Client: S3Client;
    Bucket: string;
    Key: string;
    partSize?: number;
    onProgress?: (progress: { loaded: number; total: number }) => void;
}

interface Part {
    ETag: string;
    PartNumber: number;
}

export async function uploadFileToS3Multipart({
    file,
    s3Client,
    Bucket,
    Key,
    partSize = 5 * 1024 * 1024,
    onProgress,
}: UploadFileMultipartParams): Promise<string> {
    let UploadId: string | undefined;
    try {
        UploadId = await initiateMultipartUpload(s3Client, Bucket, Key, file.type);
        const numParts = Math.ceil(file.size / partSize);
        const parts: Part[] = [];
        let uploadedBytes = 0;
        for (let partNumber = 1; partNumber <= numParts; partNumber++) {
            const start = (partNumber - 1) * partSize;
            const end = Math.min(start + partSize, file.size);
            const blob = file.slice(start, end);
            const part = await uploadPart(s3Client, Bucket, Key, UploadId, partNumber, blob);
            parts.push(part);
            uploadedBytes += end - start;
            if (onProgress) {
                onProgress({ loaded: uploadedBytes, total: file.size });
            }
        }
        const location = await completeMultipartUpload(s3Client, Bucket, Key, UploadId, parts);
        return location || 'Failed to complete multipart upload: Location is undefined';
    } catch (err) {
        if (UploadId) {
            await abortMultipartUpload(s3Client, Bucket, Key, UploadId);
        }
        throw err;
    }
}


async function initiateMultipartUpload(
    s3Client: S3Client,
    Bucket: string,
    Key: string,
    ContentType: string
): Promise<string> {
    const createRes = await s3Client.send(
        new CreateMultipartUploadCommand({
            Bucket,
            Key,
            ContentType,
        })
    );
    return createRes.UploadId!;
}

async function uploadPart(
    s3Client: S3Client,
    Bucket: string,
    Key: string,
    UploadId: string,
    partNumber: number,
    blob: Blob
): Promise<Part> {
    const uploadPartRes = await s3Client.send(
        new UploadPartCommand({
            Bucket,
            Key,
            UploadId,
            PartNumber: partNumber,
            Body: new Uint8Array(await blob.arrayBuffer()),
        })
    );
    return {
        ETag: uploadPartRes.ETag!,
        PartNumber: partNumber,
    };
}

async function completeMultipartUpload(
    s3Client: S3Client,
    Bucket: string,
    Key: string,
    UploadId: string,
    parts: Part[]
): Promise<string | undefined> {
   const location = await s3Client.send(
        new CompleteMultipartUploadCommand({
            Bucket,
            Key,
            UploadId,
            MultipartUpload: { Parts: parts },
        })
    );
    return location.Location;
}

async function abortMultipartUpload(
    s3Client: S3Client,
    Bucket: string,
    Key: string,
    UploadId: string
): Promise<void> {
    await s3Client.send(
        new AbortMultipartUploadCommand({
            Bucket,
            Key,
            UploadId,
        })
    );
}

