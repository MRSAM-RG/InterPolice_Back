import db from '../../config/dbconexion.js';

// Obtener todos los ciudadanos
export async function getAllCiudadanos() {
  const [rows] = await db.query('SELECT * FROM ciudadanos ORDER BY created_at DESC');
  return rows;
}

// Obtener ciudadano por ID
export async function getCiudadanoById(id) {
  const [rows] = await db.query('SELECT * FROM ciudadanos WHERE codigo = ?', [id]);
  return rows[0] || null;
}

// Crear ciudadano
export async function createCiudadano(ciudadano) {
  const {
    nombre, apellido, apodo, fecha_nacimiento,
    planeta_origen, planeta_residencia, foto,
    codigo_qr, estado_id_estado
  } = ciudadano;

  const [result] = await db.query(
    `INSERT INTO ciudadanos 
    (nombre, apellido, apodo, fecha_nacimiento, planeta_origen, planeta_residencia, foto, codigo_qr, estado_id_estado) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [nombre, apellido, apodo, fecha_nacimiento, planeta_origen, planeta_residencia, foto, codigo_qr, estado_id_estado]
  );

  return { codigo: result.insertId, ...ciudadano };
}

// Actualizar ciudadano
export async function updateCiudadano(id, ciudadano) {
  const {
    nombre, apellido, apodo, fecha_nacimiento,
    planeta_origen, planeta_residencia, foto,
    codigo_qr, estado_id_estado
  } = ciudadano;

  const [result] = await db.query(
    `UPDATE ciudadanos 
    SET nombre=?, apellido=?, apodo=?, fecha_nacimiento=?, planeta_origen=?, planeta_residencia=?, foto=?, codigo_qr=?, estado_id_estado=? 
    WHERE codigo=?`,
    [nombre, apellido, apodo, fecha_nacimiento, planeta_origen, planeta_residencia, foto, codigo_qr, estado_id_estado, id]
  );

  return result.affectedRows > 0 ? { codigo: id, ...ciudadano } : null;
}

// Eliminar ciudadano
export async function deleteCiudadano(id) {
  const [result] = await db.query('DELETE FROM ciudadanos WHERE codigo = ?', [id]);
  return result.affectedRows > 0;
}
