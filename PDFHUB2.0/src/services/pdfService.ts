import { PDFDocument } from "pdf-lib";

export async function mergePDFs(files: File[]): Promise<Uint8Array> {
  const mergedPdf = await PDFDocument.create();

  for (const file of files) {
    const bytes = await file.arrayBuffer();
    const pdf = await PDFDocument.load(bytes);
    const pages = await mergedPdf.copyPages(
      pdf,
      pdf.getPageIndices()
    );

    pages.forEach((page) => {
      mergedPdf.addPage(page);
    });
  }

  return await mergedPdf.save();
}

export async function getFileInfo(file: File): Promise<{ size: string; sizeBytes: number }> {
  const sizeBytes = file.size;
  const sizeKB = sizeBytes / 1024;
  const sizeMB = sizeKB / 1024;

  let size: string;
  if (sizeMB > 1) {
    size = `${sizeMB.toFixed(2)} MB`;
  } else if (sizeKB > 1) {
    size = `${sizeKB.toFixed(2)} KB`;
  } else {
    size = `${sizeBytes} B`;
  }

  return { size, sizeBytes };
}

export function estimateMergedSize(totalSizeBytes: number): string {
  // Estimate slight reduction due to compression (~5-10%)
  const estimatedBytes = totalSizeBytes * 0.92;
  const estimatedMB = estimatedBytes / (1024 * 1024);

  if (estimatedMB > 1) {
    return `~${estimatedMB.toFixed(2)} MB`;
  } else {
    return `~${(estimatedBytes / 1024).toFixed(2)} KB`;
  }
}