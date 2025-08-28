import express from 'express';
import multer from 'multer';
import path from 'path';
import { body, param } from 'express-validator';

import {
  getUsuarios,
  getUsuario,
  createUsuario,
  updateUsuario,
  deleteUsuario,
  authUsuario,
  subirImagen,
} from './usuario.controller.js';

import { requireAuth, authorize } from '../../middlewares/auth.js';

const router = express.Router();

// ——— Multer seguro ———
const MAX_IMG_SIZE = Number(process.env.MAX_IMG_SIZE || 2_000_000); // ~2MB
const almacenamiento = multer.diskStorage({
  destination: (req, file, cb) => cb(null, './public/imgs/users'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const base = path.basename(file.originalname, ext).replace(/[^\w\-]+/g, '');
    cb(null, `user-${Date.now()}-${base}${ext}`);
  }
});

function fileFilter(req, file, cb) {
  const allowed = ['image/jpeg', 'image/png', 'image/jpg'];
  if (!allowed.includes(file.mimetype)) {
    return cb(new Error('Formato de imagen no permitido'), false);
  }
  cb(null, true);
}

const subir = multer({
  storage: almacenamiento,
  limits: { fileSize: MAX_IMG_SIZE },
  fileFilter
});

// ——— Validaciones ———
const vIdParam = [param('id').isInt({ gt: 0 }).withMessage('id inválido')];

const vCrear = [
  body('nombre_usuario').trim().isLength({ min: 2, max: 80 }).withMessage('nombre inválido'),
  body('correo_usuario').trim().isEmail().normalizeEmail().withMessage('correo inválido'),
  body('password_usuario').isLength({ min: 8, max: 72 }).withMessage('password 8-72 chars'),
  body('telefono_usuario').optional({ nullable: true }).trim().isLength({ min: 5, max: 20 }).withMessage('teléfono inválido'),
  body('rol_usuario').optional().isIn(['admin','policia','general','gestor']).withMessage('rol inválido'),
  body('fecha_usuario').optional().isISO8601().toDate().withMessage('fecha inválida'),
];

const vActualizar = [
  body('nombre_usuario').optional().trim().isLength({ min: 2, max: 80 }),
  body('correo_usuario').optional().trim().isEmail().normalizeEmail(),
  body('password_usuario').optional().isLength({ min: 8, max: 72 }),
  body('telefono_usuario').optional({ nullable: true }).trim().isLength({ min: 5, max: 20 }),
  body('rol_usuario').optional().isIn(['admin','policia','general','gestor']),
  body('fecha_usuario').optional().isISO8601().toDate(),
];

const vLogin = [
  body('correo_usuario').trim().isEmail().normalizeEmail().withMessage('correo requerido'),
  body('password_usuario').isLength({ min: 8 }).withMessage('password requerido'),
];

// ——— Rutas ———
// Rutas públicas (sin autenticación)
router.post('/register', vCrear, createUsuario);                    // Registro público
router.post('/login', vLogin, authUsuario);                         // Login público
router.get('/public', getUsuarios);                                 // Lista pública para testing

// Rutas protegidas (requieren autenticación)
router.get('/', requireAuth, authorize('admin','gestor','policia'), getUsuarios);
router.get('/:id', requireAuth, vIdParam, getUsuario);
router.post('/', requireAuth, authorize('admin','gestor'), vCrear, createUsuario);
router.post('/subirImagen/:id',
  requireAuth, vIdParam, subir.single('file0'), subirImagen
);
router.put('/:id',
  requireAuth, authorize('admin','gestor'), vIdParam, vActualizar, updateUsuario
);
router.delete('/:id',
  requireAuth, authorize('admin'), vIdParam, deleteUsuario
);

export default router;
