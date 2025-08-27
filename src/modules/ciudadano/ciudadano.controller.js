import * as ciudadanoModel from './ciudadano.model.js';
import { validationResult } from 'express-validator';
import { 
  mockGetAllCiudadanos, 
  mockGetCiudadanoById, 
  mockCreateCiudadano, 
  mockUpdateCiudadano, 
  mockDeleteCiudadano 
} from '../../utils/mockCiudadanos.js';

// Obtener todos
export async function getCiudadanos(req, res) {
  try {
    const ciudadanos = await ciudadanoModel.getAllCiudadanos();
    res.status(200).json({ status: "ok", data: ciudadanos });
  } catch (error) {
    console.error('getCiudadanos database error:', error);
    console.log('🔄 Falling back to mock ciudadanos data...');
    
    // Fallback to mock data if database is not available
    const mockResult = mockGetAllCiudadanos();
    res.status(200).json(mockResult);
  }
}

// Obtener uno
export async function getCiudadano(req, res) {
  try {
    const ciudadano = await ciudadanoModel.getCiudadanoById(req.params.id);
    if (!ciudadano) return res.status(404).json({ error: 'Ciudadano no encontrado' });
    res.status(200).json({ status: "ok", data: ciudadano });
  } catch (error) {
    console.error('getCiudadano database error:', error);
    console.log('🔄 Falling back to mock ciudadano data...');
    
    // Fallback to mock data
    const mockResult = mockGetCiudadanoById(req.params.id);
    if (!mockResult) {
      return res.status(404).json({ error: 'Ciudadano no encontrado' });
    }
    res.status(200).json(mockResult);
  }
}

// Crear
export async function createCiudadano(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const nuevoCiudadano = await ciudadanoModel.createCiudadano(req.body);
    res.status(201).json({ status: "ok", data: nuevoCiudadano });
  } catch (error) {
    console.error('createCiudadano database error:', error);
    console.log('🔄 Falling back to mock ciudadano creation...');
    
    // Fallback to mock creation
    try {
      const mockResult = mockCreateCiudadano(req.body);
      res.status(201).json(mockResult);
    } catch (mockError) {
      console.error('Mock creation error:', mockError);
      res.status(500).json({ error: 'Error al crear ciudadano' });
    }
  }
}

// Actualizar
export async function updateCiudadano(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const actualizado = await ciudadanoModel.updateCiudadano(req.params.id, req.body);
    res.status(200).json({ status: "ok", data: actualizado });
  } catch (error) {
    console.error('updateCiudadano database error:', error);
    console.log('🔄 Falling back to mock ciudadano update...');
    
    // Fallback to mock update
    try {
      const mockResult = mockUpdateCiudadano(req.params.id, req.body);
      res.status(200).json(mockResult);
    } catch (mockError) {
      console.error('Mock update error:', mockError);
      res.status(500).json({ error: 'Error al actualizar ciudadano' });
    }
  }
}

// Eliminar
export async function deleteCiudadano(req, res) {
  try {
    await ciudadanoModel.deleteCiudadano(req.params.id);
    res.status(200).json({ status: "ok", data: { codigo: req.params.id } });
  } catch (error) {
    console.error('deleteCiudadano database error:', error);
    console.log('🔄 Falling back to mock ciudadano deletion...');
    
    // Fallback to mock deletion
    try {
      const mockResult = mockDeleteCiudadano(req.params.id);
      res.status(200).json(mockResult);
    } catch (mockError) {
      console.error('Mock deletion error:', mockError);
      res.status(500).json({ error: 'Error al eliminar ciudadano' });
    }
  }
}
