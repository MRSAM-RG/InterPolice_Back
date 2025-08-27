import express from "express";
import { 
    generarReportePDF, 
    generarReporteExcel,
    generarReporteCiudadanosPDF,
    generarReporteCiudadanosExcel,
    generarReporteDelitosPDF,
    generarReporteDelitosExcel,
    generarReporteAmonestacionesPDF,
    generarReporteAmonestacionesExcel
} from "./reporte.controller.js";

const router = express.Router();

// Rutas generales (backward compatibility)
router.get("/pdf", generarReportePDF);
router.get("/excel", generarReporteExcel);

// Rutas específicas por tipo
router.get("/ciudadanos/pdf", generarReporteCiudadanosPDF);
router.get("/ciudadanos/excel", generarReporteCiudadanosExcel);
router.get("/delitos/pdf", generarReporteDelitosPDF);
router.get("/delitos/excel", generarReporteDelitosExcel);
router.get("/amonestaciones/pdf", generarReporteAmonestacionesPDF);
router.get("/amonestaciones/excel", generarReporteAmonestacionesExcel);
router.get("/general/pdf", generarReportePDF);
router.get("/general/excel", generarReporteExcel);

export default router;
