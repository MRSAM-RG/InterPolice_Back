import jwt from 'jsonwebtoken';

const { JWT_SECRET, JWT_EXPIRES } = process.env;

export function generarToken(payload, expiresIn = JWT_EXPIRES || '12h') {
  // payload mínimo: { idUsuario, rol_usuario }
    if (!JWT_SECRET) {
    throw new Error('Falta JWT_SECRET en variables de entorno');
    }
    return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

