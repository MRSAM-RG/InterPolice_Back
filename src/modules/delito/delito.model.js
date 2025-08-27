import db from '../../config/dbconexion.js';

// Obtener todos los delitos
export async function getAllDelitos() {
    const [rows] = await db.query(`
    SELECT delitos.*, ciudadanos.nombre AS ciudadano_nombre, ciudadanos.apellido AS ciudadano_apellido
    FROM delitos
    JOIN ciudadanos ON delitos.ciudadano_id = ciudadanos.codigo
    ORDER BY delitos.created_at DESC
    `);
    return rows;
}

// Obtener delito por ID
export async function getDelitoById(id) {
    const [rows] = await db.query('SELECT * FROM delitos WHERE id = ?', [id]);
    return rows[0] || null;
}

// Crear delito
export async function createDelito(data) {
    const { ciudadano_id, tipo, fecha, descripcion } = data;
    const [result] = await db.query(
        `INSERT INTO delitos (ciudadano_id, tipo, fecha, descripcion)
        VALUES (?, ?, ?, ?)`,
        [ciudadano_id, tipo, fecha, descripcion]
    );
    return { id: result.insertId, ...data };
}

// Actualizar delito
export async function updateDelito(id, data) {
    const { ciudadano_id, tipo, fecha, descripcion } = data;
    const [result] = await db.query(
        `UPDATE delitos SET ciudadano_id=?, tipo=?, fecha=?, descripcion=?
        WHERE id=?`,
        [ciudadano_id, tipo, fecha, descripcion, id]
    );
    return result.affectedRows > 0 ? { id, ...data } : null;
}

// Eliminar delito
export async function deleteDelito(id) {
    const [result] = await db.query('DELETE FROM delitos WHERE id=?', [id]);
    return result.affectedRows > 0;
}
