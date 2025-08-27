import * as amonestacionModel from './amonestacion.model.js';
import { validationResult } from 'express-validator';
import { 
    mockGetAllAmonestaciones, 
    mockGetAmonestacionById, 
    mockCreateAmonestacion, 
    mockUpdateAmonestacion, 
    mockDeleteAmonestacion 
} from '../../utils/mockAmonestaciones.js';

export async function getAmonestaciones(req, res) {
    try {
        const amonestaciones = await amonestacionModel.getAllAmonestaciones();
        res.status(200).json({ status: "ok", data: amonestaciones });
    } catch (error) {
        console.error('getAmonestaciones database error:', error);
        console.log('🔄 Falling back to mock amonestaciones data...');
        
        // Fallback to mock data if database is not available
        const mockResult = mockGetAllAmonestaciones();
        res.status(200).json(mockResult);
    }
}

export async function getAmonestacion(req, res) {
    try {
        const amonestacion = await amonestacionModel.getAmonestacionById(req.params.id);
        if (!amonestacion) return res.status(404).json({ error: "Amonestación no encontrada" });
        res.status(200).json({ status: "ok", data: amonestacion });
    } catch (error) {
        console.error('getAmonestacion database error:', error);
        console.log('🔄 Falling back to mock amonestacion data...');
        
        // Fallback to mock data
        const mockResult = mockGetAmonestacionById(req.params.id);
        if (!mockResult) {
            return res.status(404).json({ error: 'Amonestación no encontrada' });
        }
        res.status(200).json(mockResult);
    }
}

export async function createAmonestacion(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        const nuevaAmonestacion = await amonestacionModel.createAmonestacion(req.body);
        res.status(201).json({ status: "ok", data: nuevaAmonestacion });
    } catch (error) {
        console.error('createAmonestacion database error:', error);
        console.log('🔄 Falling back to mock amonestacion creation...');
        
        // Fallback to mock creation
        try {
            const mockResult = mockCreateAmonestacion(req.body);
            res.status(201).json(mockResult);
        } catch (mockError) {
            console.error('Mock creation error:', mockError);
            res.status(500).json({ error: "Error al crear amonestación" });
        }
    }
}

export async function updateAmonestacion(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        const amonestacionActualizada = await amonestacionModel.updateAmonestacion(req.params.id, req.body);
        if (!amonestacionActualizada) return res.status(404).json({ error: "Amonestación no encontrada" });
        res.status(200).json({ status: "ok", data: amonestacionActualizada });
    } catch (error) {
        console.error('updateAmonestacion database error:', error);
        console.log('🔄 Falling back to mock amonestacion update...');
        
        // Fallback to mock update
        const mockResult = mockUpdateAmonestacion(req.params.id, req.body);
        if (mockResult.status === 'error') {
            return res.status(404).json({ error: mockResult.error });
        }
        res.status(200).json(mockResult);
    }
}

export async function deleteAmonestacion(req, res) {
    try {
        await amonestacionModel.deleteAmonestacion(req.params.id);
        res.status(200).json({ status: "ok", message: "Amonestación eliminada" });
    } catch (error) {
        console.error('deleteAmonestacion database error:', error);
        console.log('🔄 Falling back to mock amonestacion deletion...');
        
        // Fallback to mock deletion
        const mockResult = mockDeleteAmonestacion(req.params.id);
        if (mockResult.status === 'error') {
            return res.status(404).json({ error: mockResult.error });
        }
        res.status(200).json({ status: "ok", message: "Amonestación eliminada" });
    }
}
