import sharp from 'sharp';

export async function optimizeImage(file: File) {
  if (!file.size || file.size > 4 * 1024 * 1024) throw new Error('Image size');
  const image = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 24000000 });
  const { format, pages, compression } = await image.metadata();
  if ((pages || 1) > 1 || !(['jpeg', 'png', 'webp'].includes(format || '') ||
      (format === 'heif' && compression === 'av1'))) throw new Error('Image format');

  // Re-encode static images without retaining camera metadata.
  for (const [width, quality] of [[1920, 82], [1440, 73], [1080, 65], [800, 60], [540, 55]]) {
    const webp = await image.clone().rotate()
      .resize({ width, height: width, fit: 'inside', withoutEnlargement: true })
      .webp({ quality }).toBuffer();
    if (webp.length <= 100 * 1024) return webp;
  }
  throw new Error('Output size');
}
