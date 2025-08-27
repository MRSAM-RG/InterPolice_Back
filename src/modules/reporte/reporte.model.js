import { pool } from '../../db.js';

// Reporte de ciudadanos
export async function getReporteCiudadanos() {
    const [rows] = await pool.query('SELECT * FROM ciudadanos');
    return rows;
}

// Reporte de amonestaciones
export async function getReporteAmonestaciones() {
    const [rows] = await pool.query(`
    SELECT amonestaciones.*, ciudadanos.nombre, ciudadanos.apellido
    FROM amonestaciones
    JOIN ciudadanos ON amonestaciones.ciudadano_id = ciudadanos.id
    `);
    return rows;
}

// Reporte de delitos
export async function getReporteDelitos() {
    const [rows] = await pool.query(`
    SELECT delitos.*, ciudadanos.nombre, ciudadanos.apellido
    FROM delitos
    JOIN ciudadanos ON delitos.ciudadano_id = ciudadanos.id
    `);
    return rows;
}
