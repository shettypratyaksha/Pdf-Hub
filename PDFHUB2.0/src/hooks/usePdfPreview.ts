import { useEffect, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";

// Set worker path
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

interface PdfPreviewData {
  thumbnail: string;
  pageCount: number;
  loading: boolean;
  error: string | null;
}

export function usePdfPreview(file: File | null): PdfPreviewData {
  const [thumbnail, setThumbnail] = useState<string>("");
  const [pageCount, setPageCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setThumbnail("");
      setPageCount(0);
      return;
    }

    const generatePreview = async () => {
      try {
        setLoading(true);
        setError(null);

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

        // Set page count
        setPageCount(pdf.numPages);

        // Generate thumbnail from first page
        const page = await pdf.getPage(1);
        const scale = 1.5;
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Failed to get canvas context");
        }

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({
          canvasContext: context,
          viewport: viewport,
          canvas: canvas,
        }).promise;

        const imageData = canvas.toDataURL("image/jpeg", 0.8);
        setThumbnail(imageData);
      } catch (err) {
        console.error("Error generating PDF preview:", err);
        setError("Failed to generate preview");
        setThumbnail("");
      } finally {
        setLoading(false);
      }
    };

    generatePreview();
  }, [file]);

  return { thumbnail, pageCount, loading, error };
}
