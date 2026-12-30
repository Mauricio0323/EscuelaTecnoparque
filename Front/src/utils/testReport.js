import { jsPDF } from "jspdf";

const textStyles = {
  title: { size: 18, height: 9, gap: 0, bold: true },
  section: { size: 13, height: 6, gap: 4, bold: true },
  group: { size: 10, height: 5, gap: 2, bold: true },
  row: { size: 10, height: 5, gap: 0, bold: false },
};

export function createTestReport(name, entries) {
  const pdf = new jsPDF({ format: "a4", unit: "mm" });
  const margin = 16;
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const contentWidth = pageWidth - margin * 2;
  const bottom = pageHeight - margin;
  let y = margin;

  const addPage = () => {
    pdf.addPage();
    y = margin;
  };

  const writeEntry = ({ kind, text }) => {
    const style = textStyles[kind];
    pdf.setFont("helvetica", style.bold ? "bold" : "normal");
    pdf.setFontSize(style.size);
    const lines = pdf.splitTextToSize(text, contentWidth);

    // Keep section headings with the beginning of their content.
    const followingLine = style.bold ? textStyles.row.height : 0;
    if (
      style.bold &&
      y + style.gap + style.height * lines.length + followingLine > bottom
    ) {
      addPage();
    } else {
      y += style.gap;
    }

    for (const line of lines) {
      if (y + style.height > bottom) addPage();
      pdf.text(line, margin, y, { baseline: "top" });
      y += style.height;
    }
  };

  writeEntry({ kind: "title", text: "Reporte de evaluación" });
  writeEntry({ kind: "row", text: `Evaluado: ${name || "-"}` });
  entries.forEach(writeEntry);

  const pages = pdf.getNumberOfPages();
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  for (let page = 1; page <= pages; page += 1) {
    pdf.setPage(page);
    pdf.text(`${page} / ${pages}`, pageWidth - margin, pageHeight - 8, {
      align: "right",
    });
  }

  return pdf;
}
