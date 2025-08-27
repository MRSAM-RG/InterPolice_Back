import db from '../../config/dbconexion.js';
import bcrypt from 'bcryptjs';

// Campos que nunca debes exponer
const PUBLIC_USER_FIELDS = [
  'idUsuario', 'nombre_usuario', 'correo_usuario', 'foto_usuario',
  'telefono_usuario', 'rol_usuario', 'fecha_usuario'
];

// Helper para proyectar columnas públicas
const publicCols = PUBLIC_USER_FIELDS.join(', ');

// ——— Consultas ———

// Obtener todos (sin password)
export async function getAllUsuariosBD() {
  const [rows] = await db.query(`SELECT ${publicCols} FROM Usuario`);
  return rows;
}

// Obtener por ID (sin password)
export async function getUsuarioByIdBD(id) {
  const [rows] = await db.query(`SELECT ${publicCols} FROM Usuario WHERE idUsuario = ?`, [id]);
  return rows[0] || null;
}

// Crear usuario (hash de password + validación de email único)
export async function createUsuarioBD(usuario) {
  const {
    nombre_usuario,
    correo_usuario,
    password_usuario,
    foto_usuario = null,
    telefono_usuario = null,
    rol_usuario = 'general',
    fecha_usuario = new Date()
  } = usuario;

  const [existe] = await db.query(
    'SELECT 1 FROM Usuario WHERE correo_usuario = ? LIMIT 1',
    [correo_usuario]
  );
  if (existe.length) {
    const e = new Error('El correo ya está en uso');
    e.code = 'EMAIL_IN_USE';
    throw e;
  }

  const passwordHash = await bcrypt.hash(password_usuario, 10);

  const [result] = await db.query(
    'INSERT INTO Usuario SET ?',
    [{ nombre_usuario, correo_usuario, password_usuario: passwordHash, foto_usuario, telefono_usuario, rol_usuario, fecha_usuario }]
  );

  return { idUsuario: result.insertId, nombre_usuario, correo_usuario, foto_usuario, telefono_usuario, rol_usuario, fecha_usuario };
}

// Actualizar usuario (parcial; re-hash si envían password)
export async function updateUsuarioBD(id, usuario) {
  const campos = { ...usuario };

  if (campos.password_usuario) {
    campos.password_usuario = await bcrypt.hash(campos.password_usuario, 10);
  }

  // Evitar cambiar id desde el body
  delete campos.idUsuario;

  const [result] = await db.query('UPDATE Usuario SET ? WHERE idUsuario = ?', [campos, id]);
  return { affectedRows: result.affectedRows };
}

// Eliminar usuario
export async function deleteUsuarioBD(id) {
  const [result] = await db.query('DELETE FROM Usuario WHERE idUsuario = ?', [id]);
  return { affectedRows: result.affectedRows };
}

// Autenticación por correo y password
export async function authUsuarioBD(correo, password) {
  const [rows] = await db.query(
    'SELECT * FROM Usuario WHERE correo_usuario = ? LIMIT 1',
    [correo]
  );
  if (!rows.length) return null;

  const usuario = rows[0];
  const ok = await bcrypt.compare(password, usuario.password_usuario);
  if (!ok) return null;

  // Quitar password antes de regresar
  delete usuario.password_usuario;
  return usuario; // contiene idUsuario, rol_usuario, etc.
}

// Actualizar ruta de imagen
export async function updateImagenBD(nombreArchivo, id) {
  const [result] = await db.query(
    'UPDATE Usuario SET foto_usuario = ? WHERE idUsuario = ?',
    [nombreArchivo, id]
  );
  return { affectedRows: result.affectedRows };
}
