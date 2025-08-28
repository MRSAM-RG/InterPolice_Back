import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import usuarioRoutes from "./src/modules/usuario/usuario.routes.js";
import ciudadanoRoutes from "./src/modules/ciudadano/ciudadano.routes.js";
import amonestacionRoutes from "./src/modules/amonestacion/amonestacion.routes.js";
import delitoRoutes from "./src/modules/delito/delito.routes.js";
import reporteRoutes from "./src/modules/reporte/reporte.routes.js";
import estadoRoutes from "./src/modules/estado/estado.routes.js";

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000', 'http://127.0.0.1:5500'],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Static files for uploads
app.use('/uploads', express.static('public/imgs'));

// API Routes
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/ciudadanos', ciudadanoRoutes);
app.use('/api/amonestaciones', amonestacionRoutes);
app.use('/api/delitos', delitoRoutes);
app.use('/api/reportes', reporteRoutes);
app.use('/api/estados', estadoRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'InterPolice API funcionando',
    version: '1.0.1',
    endpoints: {
      usuarios: '/api/usuarios',
      ciudadanos: '/api/ciudadanos',
      amonestaciones: '/api/amonestaciones',
      delitos: '/api/delitos',
      reportes: '/api/reportes',
      estados: '/api/estados'
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint no encontrado',
    method: req.method,
    url: req.originalUrl
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error('Server Error:', error);
  res.status(500).json({
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Error interno'
  });
});

// Start server only if this file is run directly
const PORT = process.env.PORT || 4101;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 InterPolice Backend running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}`);
  console.log(`🔗 Database: ${process.env.DB_NAME}`);
});

export default app;