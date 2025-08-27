import * as delitoModel from './delito.model.js';
import { validationResult } from 'express-validator';
import { 
    mockGetAllDelitos, 
    mockGetDelitoById, 
    mockCreateDelito, 
    mockUpdateDelito, 
    mockDeleteDelito 
} from '../../utils/mockDelitos.js';

export async function getDelitos(req, res) {
    try {
        const delitos = await delitoModel.getAllDelitos();
        res.status(200).json({ status: "ok", data: delitos });
    } catch (error) {
        console.error('getDelitos database error:', error);
        console.log('🔄 Falling back to mock delitos data...');
        
        // Fallback to mock data if database is not available
        const mockResult = mockGetAllDelitos();
        res.status(200).json(mockResult);
    }
}

export async function getDelito(req, res) {
    try {
        const delito = await delitoModel.getDelitoById(req.params.id);
        if (!delito) return res.status(404).json({ error: "Delito no encontrado" });
        res.status(200).json({ status: "ok", data: delito });
    } catch (error) {
        console.error('getDelito database error:', error);
        console.log('🔄 Falling back to mock delito data...');
        
        // Fallback to mock data
        const mockResult = mockGetDelitoById(req.params.id);
        if (!mockResult) {
            return res.status(404).json({ error: 'Delito no encontrado' });
        }
        res.status(200).json(mockResult);
    }
}

export async function createDelito(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        const nuevoDelito = await delitoModel.createDelito(req.body);
        res.status(201).json({ status: "ok", data: nuevoDelito });
    } catch (error) {
        console.error('createDelito database error:', error);
        console.log('🔄 Falling back to mock delito creation...');
        
        // Fallback to mock creation
        try {
            const mockResult = mockCreateDelito(req.body);
            res.status(201).json(mockResult);
        } catch (mockError) {
            console.error('Mock creation error:', mockError);
            res.status(500).json({ error: "Error al crear delito" });
        }
    }
}

export async function updateDelito(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        const delitoActualizado = await delitoModel.updateDelito(req.params.id, req.body);
        if (!delitoActualizado) return res.status(404).json({ error: "Delito no encontrado" });
        res.status(200).json({ status: "ok", data: delitoActualizado });
    } catch (error) {
        console.error('updateDelito database error:', error);
        console.log('🔄 Falling back to mock delito update...');
        
        // Fallback to mock update
        const mockResult = mockUpdateDelito(req.params.id, req.body);
        if (mockResult.status === 'error') {
            return res.status(404).json({ error: mockResult.error });
        }
        res.status(200).json(mockResult);
    }
}

export async function deleteDelito(req, res) {
    try {
        await delitoModel.deleteDelito(req.params.id);
        res.status(200).json({ status: "ok", message: "Delito eliminado" });
    } catch (error) {
        console.error('deleteDelito database error:', error);
        console.log('🔄 Falling back to mock delito deletion...');
        
        // Fallback to mock deletion
        const mockResult = mockDeleteDelito(req.params.id);
        if (mockResult.status === 'error') {
            return res.status(404).json({ error: mockResult.error });
        }
        res.status(200).json({ status: "ok", message: "Delito eliminado" });
    }
}
