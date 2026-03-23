import { createWorker } from 'tesseract.js';
import pdf from 'pdf-parse';
import fs from 'fs';

export class OCRService {
  /**
   * Extract text from a file (PDF or Image)
   */
  static async extractText(filePath: string, fileType: string): Promise<string> {
    if (fileType.includes('pdf')) {
      return this.extractFromPDF(filePath);
    } else {
      return this.extractFromImage(filePath);
    }
  }

  private static async extractFromPDF(filePath: string): Promise<string> {
    const dataBuffer = fs.readFileSync(filePath);
    
    // Limit to first 5 pages for MVP speed
    try {
      const data = await pdf(dataBuffer, { max: 5 });
      return data.text || "No text found in PDF.";
    } catch (error) {
       // Fallback: If pdf-parse fails, it might be a purely scanned PDF
       return "Scanned PDF detected. Tesseract.js image extraction required (Phase 3.5 Upgrade).";
    }
  }

  private static async extractFromImage(filePath: string): Promise<string> {
    const worker = await createWorker('eng');
    const { data: { text } } = await worker.recognize(filePath);
    await worker.terminate();
    return text || "No text found in image.";
  }
}
