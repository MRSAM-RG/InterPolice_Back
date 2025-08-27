import db from '../../config/dbconexion.js';

// Obtener todas las amonestaciones
export async function getAllAmonestaciones() {
    const [rows] = await db.query(`
    SELECT amonestaciones.*, ciudadanos.nombre, ciudadanos.apellido
    FROM amonestaciones
    INNER JOIN ciudadanos ON amonestaciones.ciudadano_id = ciudadanos.id
    `);
    return rows;
}

// Obtener amonestación por ID
export async function getAmonestacionById(id) {
    const [rows] = await db.query('SELECT * FROM amonestaciones WHERE id = ?', [id]);
    return rows[0] || null;
}

// Crear amonestación
export async function createAmonestacion(data) {
    const { ciudadano_id, motivo, fecha } = data;
    const [result] = await db.query(
        `INSERT INTO amonestaciones (ciudadano_id, motivo, fecha) VALUES (?, ?, ?)`,
        [ciudadano_id, motivo, fecha]
    );
    return result.insertId;
}

// Actualizar amonestación
export async function updateAmonestacion(id, data) {
    const { ciudadano_id, motivo, fecha } = data;
    const [result] = await db.query(
        `UPDATE amonestaciones SET ciudadano_id = ?, motivo = ?, fecha = ? WHERE id = ?`,
        [ciudadano_id, motivo, fecha, id]
    );
    return result.affectedRows;
}

// Eliminar amonestación
export async function deleteAmonestacion(id) {
    const [result] = await db.query('DELETE FROM amonestaciones WHERE id = ?', [id]);
    return result.affectedRows;
}
