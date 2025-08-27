import db from '../../config/dbconexion.js';

// Obtener todos los estados
export async function getAllEstados() {
    const [rows] = await db.query('SELECT * FROM estados ORDER BY nombre ASC');
    return rows;
}

// Obtener estado por ID
export async function getEstadoById(id) {
    const [rows] = await db.query('SELECT * FROM estados WHERE id = ?', [id]);
    return rows[0] || null;
}

// Crear estado
export async function createEstado(estado) {
    const { nombre, descripcion } = estado;
    const [result] = await db.query(
        'INSERT INTO estados (nombre, descripcion) VALUES (?, ?)',
        [nombre, descripcion]
    );
    return { id: result.insertId, ...estado };
}

// Actualizar estado
export async function updateEstado(id, estado) {
    const { nombre, descripcion } = estado;
    const [result] = await db.query(
        'UPDATE estados SET nombre = ?, descripcion = ? WHERE id = ?',
        [nombre, descripcion, id]
    );
    return result.affectedRows > 0 ? { id, ...estado } : null;
}

// Eliminar estado
export async function deleteEstado(id) {
    const [result] = await db.query('DELETE FROM estados WHERE id = ?', [id]);
    return result.affectedRows > 0;
}