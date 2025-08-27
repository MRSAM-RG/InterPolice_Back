import * as usuarioModel from './usuario.model.js';
import { generarToken } from '../helpers/adminTokens.js';
import { validationResult, matchedData } from 'express-validator';
import { mockLogin, mockCreateUser, mockGetUsers, mockGetUserById } from '../../utils/mockAuth.js';

// Respuesta de error uniforme
function sendValidationErrors(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorDetails = errors.array().map(e => ({ campo: e.param, msg: e.msg }));
    console.log('❌ Validation errors:', errorDetails);
    
    res.status(400).json({
      error: 'Validación fallida',
      detalles: errorDetails
    });
    return true; // Indicates validation failed
  }
  return false; // Indicates validation passed
}

// GET /api/usuarios
export async function getUsuarios(req, res) {
  console.log('📋 Getting users list...');
  
  try {
    const usuarios = await usuarioModel.getAllUsuariosBD();
    console.log('💾 Database returned', usuarios.length, 'users');
    
    // If database returns empty, use mock data as fallback
    if (!usuarios || usuarios.length === 0) {
      console.log('🔄 Database empty, falling back to mock data...');
      const mockResult = mockGetUsers();
      console.log('✅ Returning', mockResult.data.length, 'mock users');
      return res.status(200).json(mockResult);
    }
    
    return res.status(200).json({ status: 'ok', data: usuarios });
  } catch (error) {
    console.error('❌ getUsuarios database error:', error.message);
    console.log('🔄 Falling back to mock data...');
    
    // Fallback to mock data if database is not available
    const mockResult = mockGetUsers();
    console.log('✅ Returning', mockResult.data.length, 'mock users after error');
    return res.status(200).json(mockResult);
  }
}

// GET /api/usuarios/:id
export async function getUsuario(req, res) {
  try {
    const usuario = await usuarioModel.getUsuarioByIdBD(req.params.id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
    return res.status(200).json({ status: 'ok', data: usuario });
  } catch (error) {
    console.error('getUsuario database error:', error);
    console.log('🔄 Falling back to mock data...');
    
    // Fallback to mock data
    const mockResult = mockGetUserById(req.params.id);
    if (!mockResult) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    return res.status(200).json(mockResult);
  }
}

// POST /api/usuarios
export async function createUsuario(req, res) {
  console.log('📝 Creating user with data:', req.body);
  
  try {
    const vr = sendValidationErrors(req, res);
    if (vr) {
      console.log('❌ Validation errors found');
      return;
    }

    // matchedData -> sólo campos validados
    const data = matchedData(req, { locations: ['body'] });
    console.log('✅ Validated data:', data);

    const nuevo = await usuarioModel.createUsuarioBD(data);
    console.log('✅ User created in database:', nuevo);
    return res.status(201).json({ status: 'ok', data: nuevo });
  } catch (error) {
    console.log('❌ Database error, attempting fallback:', error.message);
    
    if (error.code === 'EMAIL_IN_USE') {
      return res.status(409).json({ error: 'El correo ya está en uso' });
    }
    
    console.error('createUsuario database error:', error);
    console.log('🔄 Falling back to mock creation...');
    
    // Fallback to mock creation
    try {
      const data = matchedData(req, { locations: ['body'] });
      console.log('🔄 Mock creation with data:', data);
      
      const mockResult = await mockCreateUser(data);
      console.log('✅ Mock user created:', mockResult);
      
      return res.status(201).json(mockResult);
    } catch (mockError) {
      console.log('❌ Mock creation error:', mockError.message);
      
      if (mockError.message.includes('correo ya está en uso')) {
        return res.status(409).json({ error: 'El correo ya está en uso' });
      }
      console.error('Mock creation error:', mockError);
      return res.status(500).json({ error: 'Error al crear usuario' });
    }
  }
}

// PUT /api/usuarios/:id
export async function updateUsuario(req, res) {
  try {
    const vr = sendValidationErrors(req, res);
    if (vr) return;

    const cambios = matchedData(req, { locations: ['body'] });
    const result = await usuarioModel.updateUsuarioBD(req.params.id, cambios);

    if (!result.affectedRows) {
      return res.status(404).json({ error: 'No se pudo actualizar el usuario' });
    }
    return res.status(200).json({ status: 'ok' });
  } catch (error) {
    console.error('updateUsuario:', error);
    return res.status(500).json({ error: 'Error al actualizar usuario' });
  }
}

// DELETE /api/usuarios/:id
export async function deleteUsuario(req, res) {
  try {
    const result = await usuarioModel.deleteUsuarioBD(req.params.id);
    if (!result.affectedRows) {
      return res.status(404).json({ error: 'No se pudo eliminar el usuario' });
    }
    return res.status(200).json({ status: 'ok', data: { idUsuario: req.params.id } });
  } catch (error) {
    console.error('deleteUsuario:', error);
    return res.status(500).json({ error: 'Error al eliminar usuario' });
  }
}

// POST /api/usuarios/login
export async function authUsuario(req, res) {
  console.log('🔐 Login attempt started');
  console.log('Request body:', req.body);
  
  try {
    const vr = sendValidationErrors(req, res);
    if (vr) {
      console.log('❌ Validation failed');
      return;
    }

    const { correo_usuario, password_usuario } = matchedData(req, { locations: ['body'] });
    console.log('✅ Validation passed for user:', correo_usuario);
    
    console.log('💾 Attempting database authentication...');
    let usuario = null;
    
    try {
      usuario = await usuarioModel.authUsuarioBD(correo_usuario, password_usuario);
    } catch (dbError) {
      console.log('❌ Database error:', dbError.message);
      console.log('🔄 Will try mock authentication...');
    }
    
    if (!usuario) {
      console.log('❌ Database authentication failed - trying mock authentication...');
      
      // Try mock authentication
      try {
        console.log('🔄 Attempting mock authentication for:', correo_usuario);
        const mockResult = await mockLogin(correo_usuario, password_usuario);
        
        if (mockResult) {
          console.log('✅ Mock authentication successful!');
          return res.status(200).json(mockResult);
        } else {
          console.log('❌ Mock authentication also failed');
          return res.status(401).json({ error: 'Credenciales inválidas' });
        }
      } catch (mockError) {
        console.error('❌ Mock authentication error:', mockError.message);
        return res.status(401).json({ error: 'Credenciales inválidas' });
      }
    }
    
    console.log('✅ Database authentication successful for:', usuario.nombre_usuario);
    const token = generarToken({ idUsuario: usuario.idUsuario, rol_usuario: usuario.rol_usuario });
    return res.status(200).json({
      status: 'ok',
      usuario: {
        idUsuario: usuario.idUsuario,
        nombre_usuario: usuario.nombre_usuario,
        correo_usuario: usuario.correo_usuario,
        rol_usuario: usuario.rol_usuario,
        foto_usuario: usuario.foto_usuario ?? null
      },
      token
    });
  } catch (error) {
    console.error('❌ authUsuario unexpected error:', error.message);
    
    // Final fallback to mock authentication
    try {
      const { correo_usuario, password_usuario } = matchedData(req, { locations: ['body'] });
      console.log('🔄 Final fallback - attempting mock authentication for:', correo_usuario);
      
      const mockResult = await mockLogin(correo_usuario, password_usuario);
      
      if (!mockResult) {
        console.log('❌ Final mock authentication failed');
        return res.status(401).json({ error: 'Credenciales inválidas' });
      }
      
      console.log('✅ Final mock authentication successful!');
      return res.status(200).json(mockResult);
    } catch (mockError) {
      console.error('❌ Final mock authentication error:', mockError.message);
      return res.status(500).json({ error: 'Error en la autenticación de usuario' });
    }
  }
}

// POST /api/usuarios/subirImagen/:id
export async function subirImagen(req, res) {
  try {
    if (!req.file) return res.status(400).json({ error: 'No se ha subido ningún archivo' });

    const idUsuario = req.params.id;
    const existe = await usuarioModel.getUsuarioByIdBD(idUsuario);
    if (!existe) return res.status(404).json({ error: 'Usuario no encontrado' });

    // Multer ya filtró mimetype; aquí sólo guardamos nombre (evitar path traversal)
    const nombre = req.file.filename;
    const result = await usuarioModel.updateImagenBD(nombre, idUsuario);

    if (!result.affectedRows) {
      return res.status(500).json({ error: 'No se pudo actualizar la imagen' });
    }

    return res.status(200).json({ status: 'ok', data: { foto_usuario: nombre } });
  } catch (error) {
    console.error('subirImagen:', error);
    return res.status(500).json({ error: 'Error al subir imagen' });
  }
}
