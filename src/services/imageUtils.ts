export function compressImageFileToDataUrl(
  file: File,
  maxDimension = 640,
  quality = 0.74
): Promise<string> {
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

        const attempts = [
          canvas.toDataURL('image/webp', quality),
          canvas.toDataURL('image/webp', 0.55),
          canvas.toDataURL('image/jpeg', 0.65),
          canvas.toDataURL('image/jpeg', 0.45),
        ];

        for (const candidate of attempts) {
          if (candidate.startsWith('data:image/') && candidate.length <= 125000) {
            resolve(candidate);
            return;
          }
        }
        resolve(attempts[attempts.length - 1]);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function isValidImageInput(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > 200000) return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('data:image/')
  );
}
