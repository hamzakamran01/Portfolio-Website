/**
 * Light copy of a screenshot for the Work flight. PNG screenshots weigh
 * 0.3-2 MB; scripts/make-thumbs.ps1 writes JPEG copies to
 * /assets/thumbs/{lg,sm}/<same path>.jpg. WebP sources are already light and
 * are returned unchanged.
 */
export const thumb = (url: string, size: 'lg' | 'sm'): string =>
  /^\/assets\/.+\.png$/i.test(url)
    ? url.replace(/^\/assets\//, `/assets/thumbs/${size}/`).replace(/\.png$/i, '.jpg')
    : url;
