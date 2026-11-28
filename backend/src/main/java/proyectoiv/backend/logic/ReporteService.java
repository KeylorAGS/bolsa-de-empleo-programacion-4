package proyectoiv.backend.logic;

import com.itextpdf.text.*;
import com.itextpdf.text.pdf.*;
import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;
import java.util.List;

public class ReporteService {

    public static byte[] generarReporte(List<Puesto> puestos, int anio, int mes) throws Exception {
        Document doc = new Document();
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        PdfWriter.getInstance(doc, out);
        doc.open();

        Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16);
        Font headerFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 11);
        Font bodyFont   = FontFactory.getFont(FontFactory.HELVETICA, 10);

        doc.add(new Paragraph("Bolsa de Empleo - Reporte de Puestos", titleFont));
        doc.add(new Paragraph("Período: " + mes + "/" + anio, bodyFont));
        doc.add(Chunk.NEWLINE);

        PdfPTable table = new PdfPTable(4);
        table.setWidthPercentage(100);
        table.setWidths(new float[]{3f, 1.5f, 1f, 1.5f});

        for (String col : new String[]{"Descripción", "Empresa", "Salario", "Fecha"}) {
            PdfPCell cell = new PdfPCell(new Phrase(col, headerFont));
            cell.setBackgroundColor(BaseColor.LIGHT_GRAY);
            cell.setPadding(5);
            table.addCell(cell);
        }

        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd/MM/yyyy");
        for (Puesto p : puestos) {
            table.addCell(new Phrase(p.getDescripcion(), bodyFont));
            table.addCell(new Phrase(p.getEmpresa().getNombre(), bodyFont));
            table.addCell(new Phrase("₡ " + String.format("%.0f", p.getSalario()), bodyFont));
            table.addCell(new Phrase(p.getFechaRegistro().format(fmt), bodyFont));
        }

        doc.add(table);
        doc.add(Chunk.NEWLINE);
        doc.add(new Paragraph("Total de puestos: " + puestos.size(), bodyFont));
        doc.close();
        return out.toByteArray();
    }
}
