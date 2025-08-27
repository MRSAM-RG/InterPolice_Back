import jwt from 'jsonwebtoken';

const { JWT_SECRET } = process.env;

// Extrae "Bearer <token>"
function extraerToken(req) {
  const auth = req.headers.authorization || '';
  const [type, token] = auth.split(' ');
  if (type?.toLowerCase() === 'bearer' && token) return token;
  return null;
}

// Middleware: requiere token válido
export function requireAuth(req, res, next) {
  try {
    const token = extraerToken(req);
    if (!token) return res.status(401).json({ error: 'Token requerido' });

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { idUsuario, rol_usuario, iat, exp }
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
}

// Middleware: autorización por rol (uno o varios)
export function authorize(...rolesPermitidos) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'No autenticado' });
    if (rolesPermitidos.length === 0) return next();
    if (!rolesPermitidos.includes(req.user.rol_usuario)) {
      return res.status(403).json({ error: 'No autorizado' });
    }
    next();
  };
}
