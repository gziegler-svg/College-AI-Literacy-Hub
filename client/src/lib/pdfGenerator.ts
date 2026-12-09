import { jsPDF } from 'jspdf';

export interface PDFSection {
  title?: string;
  content: string | string[];
  type?: 'heading' | 'subheading' | 'paragraph' | 'bullet' | 'citation';
  indent?: number;
}

export interface PDFConfig {
  title: string;
  sections: PDFSection[];
  footer?: string;
}

const COLORS = {
  primary: [41, 128, 185], // Blue
  secondary: [39, 174, 96], // Green
  text: [44, 62, 80], // Dark gray
  lightGray: [149, 165, 166],
};

export function generatePDF(config: PDFConfig): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'letter',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - 2 * margin;
  let yPosition = margin;

  // Helper to add new page if needed
  const checkPageBreak = (neededSpace: number) => {
    if (yPosition + neededSpace > pageHeight - margin) {
      doc.addPage();
      yPosition = margin;
      return true;
    }
    return false;
  };

  // Add header with title
  doc.setFillColor(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2]);
  doc.rect(0, 0, pageWidth, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  
  const titleLines = doc.splitTextToSize(config.title, contentWidth);
  titleLines.forEach((line: string, index: number) => {
    doc.text(line, pageWidth / 2, 20 + (index * 8), { align: 'center' });
  });

  yPosition = 50;

  // Process sections
  config.sections.forEach((section, sectionIndex) => {
    const indent = (section.indent || 0) * 5;
    const effectiveWidth = contentWidth - indent;

    switch (section.type) {
      case 'heading':
        checkPageBreak(15);
        if (sectionIndex > 0) yPosition += 8;
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2]);
        doc.text(section.content as string, margin + indent, yPosition);
        yPosition += 10;
        break;

      case 'subheading':
        checkPageBreak(12);
        if (sectionIndex > 0) yPosition += 5;
        doc.setFontSize(13);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(COLORS.secondary[0], COLORS.secondary[1], COLORS.secondary[2]);
        doc.text(section.content as string, margin + indent, yPosition);
        yPosition += 8;
        break;

      case 'bullet':
        const bullets = Array.isArray(section.content) ? section.content : [section.content];
        bullets.forEach((bullet) => {
          checkPageBreak(10);
          doc.setFontSize(11);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(COLORS.text[0], COLORS.text[1], COLORS.text[2]);
          
          // Add bullet point
          doc.circle(margin + indent + 2, yPosition - 1.5, 0.8, 'F');
          
          const bulletLines = doc.splitTextToSize(bullet, effectiveWidth - 8);
          bulletLines.forEach((line: string, lineIndex: number) => {
            if (lineIndex > 0) checkPageBreak(6);
            doc.text(line, margin + indent + 6, yPosition);
            yPosition += 6;
          });
        });
        yPosition += 2;
        break;

      case 'citation':
        checkPageBreak(8);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'italic');
        doc.setTextColor(COLORS.lightGray[0], COLORS.lightGray[1], COLORS.lightGray[2]);
        const citationLines = doc.splitTextToSize(section.content as string, effectiveWidth);
        citationLines.forEach((line: string) => {
          checkPageBreak(5);
          doc.text(line, margin + indent, yPosition);
          yPosition += 5;
        });
        yPosition += 3;
        break;

      case 'paragraph':
      default:
        const paragraphs = Array.isArray(section.content) ? section.content : [section.content];
        paragraphs.forEach((para) => {
          checkPageBreak(10);
          doc.setFontSize(11);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(COLORS.text[0], COLORS.text[1], COLORS.text[2]);
          
          const paraLines = doc.splitTextToSize(para, effectiveWidth);
          paraLines.forEach((line: string) => {
            checkPageBreak(6);
            doc.text(line, margin + indent, yPosition);
            yPosition += 6;
          });
          yPosition += 4;
        });
        break;
    }
  });

  // Add footer on all pages
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(COLORS.lightGray[0], COLORS.lightGray[1], COLORS.lightGray[2]);
    
    if (config.footer) {
      doc.text(config.footer, margin, pageHeight - 10);
    }
    
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, pageHeight - 10, { align: 'right' });
  }

  // Save the PDF
  const fileName = config.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.pdf';
  doc.save(fileName);
}
