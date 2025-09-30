import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export interface ParsedResumeData {
  name: string;
  email: string;
  phone: string;
  fullText: string;
}

export class ResumeParser {
  static async parseFile(file: File): Promise<ParsedResumeData> {
    const fileType = file.type;
    let text = '';

    if (fileType === 'application/pdf') {
      text = await this.parsePDF(file);
    } else if (fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      text = await this.parseDOCX(file);
    } else {
      throw new Error('Unsupported file type. Please upload a PDF or DOCX file.');
    }

    return this.extractInformation(text);
  }

  private static async parsePDF(file: File): Promise<string> {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');
      fullText += pageText + '\n';
    }

    return fullText;
  }

  private static async parseDOCX(file: File): Promise<string> {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value;
  }

  private static extractInformation(text: string): ParsedResumeData {
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
    const phoneRegex = /(\+?1?[-.\s]?)?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})/g;
    
    // Extract email
    const emailMatch = text.match(emailRegex);
    const email = emailMatch ? emailMatch[0] : '';

    // Extract phone
    const phoneMatch = text.match(phoneRegex);
    const phone = phoneMatch ? phoneMatch[0] : '';

    // Extract name (simple heuristic - first line that looks like a name)
    const lines = text.split('\n').filter(line => line.trim().length > 0);
    let name = '';
    
    for (const line of lines.slice(0, 5)) { // Check first 5 lines
      const trimmedLine = line.trim();
      // Skip lines that are clearly not names
      if (trimmedLine.includes('@') || 
          trimmedLine.match(/^\d/) || 
          trimmedLine.toLowerCase().includes('resume') ||
          trimmedLine.toLowerCase().includes('cv') ||
          trimmedLine.length < 3 ||
          trimmedLine.length > 50) {
        continue;
      }
      
      // Check if it looks like a name (2-4 words, mostly letters)
      const words = trimmedLine.split(/\s+/);
      if (words.length >= 2 && words.length <= 4 && 
          words.every(word => /^[A-Za-z]+$/.test(word))) {
        name = trimmedLine;
        break;
      }
    }

    return {
      name,
      email,
      phone,
      fullText: text,
    };
  }

  static validateFile(file: File): { isValid: boolean; error?: string } {
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (file.size > maxSize) {
      return { isValid: false, error: 'File size must be less than 10MB' };
    }

    if (!allowedTypes.includes(file.type)) {
      return { isValid: false, error: 'Only PDF and DOCX files are supported' };
    }

    return { isValid: true };
  }
}