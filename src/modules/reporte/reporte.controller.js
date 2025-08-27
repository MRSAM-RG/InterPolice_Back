import PDFDocument from "pdfkit";
import ExcelJS from "exceljs";
import * as ciudadanoModel from "../ciudadano/ciudadano.model.js";
import * as delitoModel from "../delito/delito.model.js";
import { mockGetAllCiudadanos } from "../../utils/mockCiudadanos.js";
import { mockGetAllDelitos } from "../../utils/mockDelitos.js";

// Generar reporte general en PDF
export async function generarReportePDF(req, res) {
    try {
        let ciudadanos;
        try {
            ciudadanos = await ciudadanoModel.getAllCiudadanos();
        } catch (error) {
            console.log('🔄 Using mock ciudadanos data for PDF report...');
            const mockResult = mockGetAllCiudadanos();
            ciudadanos = mockResult.data || [];
        }

        const doc = new PDFDocument();

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "attachment; filename=reporte_general.pdf");

        doc.pipe(res);
        
        // Header
        doc.fontSize(24).text("InterPolice - Reporte General", { align: "center" });
        doc.fontSize(12).text(`Generado el: ${new Date().toLocaleDateString('es-ES')}`, { align: "center" });
        doc.moveDown(2);

        // Ciudadanos section
        doc.fontSize(18).text("Ciudadanos Registrados", { align: "left" });
        doc.moveDown();
        
        if (ciudadanos.length > 0) {
            ciudadanos.forEach((c, index) => {
                doc.fontSize(10).text(`${index + 1}. ID: ${c.codigo || c.id} - ${c.nombre} ${c.apellido} - Origen: ${c.planeta_origen || 'N/A'}`);
            });
        } else {
            doc.fontSize(10).text("No hay ciudadanos registrados.");
        }

        doc.end();
    } catch (error) {
        console.error("Error generando PDF:", error);
        res.status(500).json({ error: "Error al generar PDF" });
    }
}

// Generar reporte general en Excel
export async function generarReporteExcel(req, res) {
    try {
        let ciudadanos;
        try {
            ciudadanos = await ciudadanoModel.getAllCiudadanos();
        } catch (error) {
            console.log('🔄 Using mock ciudadanos data for Excel report...');
            const mockResult = mockGetAllCiudadanos();
            ciudadanos = mockResult.data || [];
        }

        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet("Reporte General");

        sheet.columns = [
            { header: "ID", key: "id", width: 10 },
            { header: "Nombre", key: "nombre", width: 20 },
            { header: "Apellido", key: "apellido", width: 20 },
            { header: "Apodo", key: "apodo", width: 15 },
            { header: "Planeta Origen", key: "planeta_origen", width: 20 },
            { header: "Planeta Residencia", key: "planeta_residencia", width: 20 }
        ];

        // Add header styling
        sheet.getRow(1).font = { bold: true };
        sheet.getRow(1).fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFE1F5FE' }
        };

        ciudadanos.forEach(c => {
            sheet.addRow({
                id: c.codigo || c.id,
                nombre: c.nombre,
                apellido: c.apellido,
                apodo: c.apodo,
                planeta_origen: c.planeta_origen,
                planeta_residencia: c.planeta_residencia
            });
        });

        res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        res.setHeader("Content-Disposition", "attachment; filename=reporte_general.xlsx");

        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        console.error("Error generando Excel:", error);
        res.status(500).json({ error: "Error al generar Excel" });
    }
}

// Reportes específicos de Ciudadanos
export async function generarReporteCiudadanosPDF(req, res) {
    try {
        let ciudadanos;
        try {
            ciudadanos = await ciudadanoModel.getAllCiudadanos();
        } catch (error) {
            console.log('🔄 Using mock ciudadanos data for PDF report...');
            const mockResult = mockGetAllCiudadanos();
            ciudadanos = mockResult.data || [];
        }

        const doc = new PDFDocument();
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "attachment; filename=reporte_ciudadanos.pdf");
        doc.pipe(res);
        
        doc.fontSize(24).text("InterPolice - Reporte de Ciudadanos", { align: "center" });
        doc.fontSize(12).text(`Generado el: ${new Date().toLocaleDateString('es-ES')}`, { align: "center" });
        doc.moveDown(2);

        ciudadanos.forEach((c, index) => {
            doc.fontSize(10).text(`${index + 1}. ID: ${c.codigo || c.id} - ${c.nombre} ${c.apellido} - ${c.apodo || 'Sin apodo'} - Origen: ${c.planeta_origen || 'N/A'}`);
        });

        doc.end();
    } catch (error) {
        console.error("Error generando PDF ciudadanos:", error);
        res.status(500).json({ error: "Error al generar PDF" });
    }
}

export async function generarReporteCiudadanosExcel(req, res) {
    try {
        let ciudadanos;
        try {
            ciudadanos = await ciudadanoModel.getAllCiudadanos();
        } catch (error) {
            console.log('🔄 Using mock ciudadanos data for Excel report...');
            const mockResult = mockGetAllCiudadanos();
            ciudadanos = mockResult.data || [];
        }

        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet("Ciudadanos");

        sheet.columns = [
            { header: "ID", key: "id", width: 10 },
            { header: "Nombre", key: "nombre", width: 20 },
            { header: "Apellido", key: "apellido", width: 20 },
            { header: "Apodo", key: "apodo", width: 15 },
            { header: "Planeta Origen", key: "planeta_origen", width: 20 },
            { header: "Planeta Residencia", key: "planeta_residencia", width: 20 }
        ];

        sheet.getRow(1).font = { bold: true };
        ciudadanos.forEach(c => sheet.addRow({
            id: c.codigo || c.id,
            nombre: c.nombre,
            apellido: c.apellido,
            apodo: c.apodo,
            planeta_origen: c.planeta_origen,
            planeta_residencia: c.planeta_residencia
        }));

        res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        res.setHeader("Content-Disposition", "attachment; filename=reporte_ciudadanos.xlsx");
        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        console.error("Error generando Excel ciudadanos:", error);
        res.status(500).json({ error: "Error al generar Excel" });
    }
}

// Reportes específicos de Delitos
export async function generarReporteDelitosPDF(req, res) {
    try {
        let delitos;
        try {
            delitos = await delitoModel.getAllDelitos();
        } catch (error) {
            console.log('🔄 Using mock delitos data for PDF report...');
            const mockResult = mockGetAllDelitos();
            delitos = mockResult.data || [];
        }

        const doc = new PDFDocument();
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "attachment; filename=reporte_delitos.pdf");
        doc.pipe(res);
        
        doc.fontSize(24).text("InterPolice - Reporte de Delitos", { align: "center" });
        doc.fontSize(12).text(`Generado el: ${new Date().toLocaleDateString('es-ES')}`, { align: "center" });
        doc.moveDown(2);

        delitos.forEach((d, index) => {
            doc.fontSize(10).text(`${index + 1}. ID: ${d.id} - Tipo: ${d.tipo} - Fecha: ${d.fecha} - Ciudadano ID: ${d.ciudadano_id}`);
            doc.fontSize(8).text(`   Descripción: ${d.descripcion}`);
        });

        doc.end();
    } catch (error) {
        console.error("Error generando PDF delitos:", error);
        res.status(500).json({ error: "Error al generar PDF" });
    }
}

export async function generarReporteDelitosExcel(req, res) {
    try {
        let delitos;
        try {
            delitos = await delitoModel.getAllDelitos();
        } catch (error) {
            console.log('🔄 Using mock delitos data for Excel report...');
            const mockResult = mockGetAllDelitos();
            delitos = mockResult.data || [];
        }

        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet("Delitos");

        sheet.columns = [
            { header: "ID", key: "id", width: 10 },
            { header: "Ciudadano ID", key: "ciudadano_id", width: 15 },
            { header: "Tipo", key: "tipo", width: 20 },
            { header: "Fecha", key: "fecha", width: 15 },
            { header: "Descripción", key: "descripcion", width: 40 }
        ];

        sheet.getRow(1).font = { bold: true };
        delitos.forEach(d => sheet.addRow(d));

        res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        res.setHeader("Content-Disposition", "attachment; filename=reporte_delitos.xlsx");
        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        console.error("Error generando Excel delitos:", error);
        res.status(500).json({ error: "Error al generar Excel" });
    }
}

// Reportes específicos de Amonestaciones (placeholder)
export async function generarReporteAmonestacionesPDF(req, res) {
    try {
        const doc = new PDFDocument();
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "attachment; filename=reporte_amonestaciones.pdf");
        doc.pipe(res);
        
        doc.fontSize(24).text("InterPolice - Reporte de Amonestaciones", { align: "center" });
        doc.fontSize(12).text(`Generado el: ${new Date().toLocaleDateString('es-ES')}`, { align: "center" });
        doc.moveDown(2);
        doc.fontSize(12).text("No hay amonestaciones registradas en el sistema.");

        doc.end();
    } catch (error) {
        console.error("Error generando PDF amonestaciones:", error);
        res.status(500).json({ error: "Error al generar PDF" });
    }
}

export async function generarReporteAmonestacionesExcel(req, res) {
    try {
        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet("Amonestaciones");

        sheet.columns = [
            { header: "ID", key: "id", width: 10 },
            { header: "Ciudadano ID", key: "ciudadano_id", width: 15 },
            { header: "Tipo", key: "tipo", width: 20 },
            { header: "Fecha", key: "fecha", width: 15 },
            { header: "Descripción", key: "descripcion", width: 40 }
        ];

        sheet.getRow(1).font = { bold: true };
        // No data for now
        sheet.addRow({ id: "No hay datos", ciudadano_id: "", tipo: "", fecha: "", descripcion: "" });

        res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        res.setHeader("Content-Disposition", "attachment; filename=reporte_amonestaciones.xlsx");
        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        console.error("Error generando Excel amonestaciones:", error);
        res.status(500).json({ error: "Error al generar Excel" });
    }
}
