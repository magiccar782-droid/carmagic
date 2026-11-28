import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from '../firebase';
import { compressImageFileToDataUrl } from './imageUtils';

function optimizeImageToBlob(
  file: File,
  maxDimension = 1200,
  quality = 0.82
): Promise<{ blob: Blob; ext: string; contentType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve({ blob, ext: 'webp', contentType: 'image/webp' });
              return;
            }
            canvas.toBlob(
              (jpegBlob) => {
                if (jpegBlob) {
                  resolve({ blob: jpegBlob, ext: 'jpg', contentType: 'image/jpeg' });
                } else {
                  reject(new Error('Failed to encode image.'));
                }
              },
              'image/jpeg',
              0.8
            );
          },
          'image/webp',
          quality
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function sanitizeStorageProductId(rawId: string): string {
  const cleaned = rawId.trim().replace(/[^a-zA-Z0-9_\-]/g, '-').replace(/-+/g, '-');
  return cleaned.length >= 2 ? cleaned.slice(0, 64) : 'catalog';
}

export async function uploadProductImageToStorage(
  file: File,
  productId: string
): Promise<string> {
  const safeId = sanitizeStorageProductId(productId);
  const uniqueSuffix = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

  try {
    const { blob, ext, contentType } = await optimizeImageToBlob(file);
    const objectRef = ref(storage, `products/${safeId}/${uniqueSuffix}.${ext}`);
    await uploadBytes(objectRef, blob, { contentType });
    return await getDownloadURL(objectRef);
  } catch (err) {
    const code = (err as { code?: string })?.code || '';
    if (code === 'storage/unauthorized' || code === 'storage/unauthenticated') {
      throw err;
    }
    // If Firebase Storage bucket isn't provisioned yet in Console, gracefully fall back to compact Data URL
    return await compressImageFileToDataUrl(file);
  }
}

export async function deleteProductImageFromStorage(imageUrl: string): Promise<void> {
  if (!imageUrl.includes('firebasestorage.googleapis.com')) {
    return;
  }
  try {
    const objectRef = ref(storage, imageUrl);
    await deleteObject(objectRef);
  } catch {
    // Ignore already-deleted or external URLs
  }
}
