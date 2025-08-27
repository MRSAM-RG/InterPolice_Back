import * as estadoModel from './estado.model.js';

// Obtener todos los estados
export async function getEstados(req, res) {
    try {
        const estados = await estadoModel.getAllEstados();
        res.status(200).json({ status: "ok", data: estados });
    } catch (error) {
        console.error('getEstados database error:', error);
        // Fallback states in case database is not available
        const fallbackEstados = [
            { id: 1, nombre: 'Activo', descripcion: 'Ciudadano con estado activo normal' },
            { id: 2, nombre: 'Inactivo', descripcion: 'Ciudadano con estado inactivo temporal' },
            { id: 3, nombre: 'Suspendido', descripcion: 'Ciudadano con estado suspendido por infracciones' }
        ];
        res.status(200).json({ status: "ok", data: fallbackEstados });
    }
}

// Obtener estado por ID
export async function getEstado(req, res) {
    try {
        const estado = await estadoModel.getEstadoById(req.params.id);
        if (!estado) return res.status(404).json({ error: "Estado no encontrado" });
        res.status(200).json({ status: "ok", data: estado });
    } catch (error) {
        console.error('getEstado database error:', error);
        res.status(500).json({ error: "Error al obtener estado" });
    }
}

// Crear estado
export async function createEstado(req, res) {
    try {
        const nuevoEstado = await estadoModel.createEstado(req.body);
        res.status(201).json({ status: "ok", data: nuevoEstado });
    } catch (error) {
        console.error('createEstado database error:', error);
        res.status(500).json({ error: "Error al crear estado" });
    }
}

// Actualizar estado
export async function updateEstado(req, res) {
    try {
        const estadoActualizado = await estadoModel.updateEstado(req.params.id, req.body);
        if (!estadoActualizado) return res.status(404).json({ error: "Estado no encontrado" });
        res.status(200).json({ status: "ok", data: estadoActualizado });
    } catch (error) {
        console.error('updateEstado database error:', error);
        res.status(500).json({ error: "Error al actualizar estado" });
    }
}

// Eliminar estado
export async function deleteEstado(req, res) {
    try {
        const eliminado = await estadoModel.deleteEstado(req.params.id);
        if (!eliminado) return res.status(404).json({ error: "Estado no encontrado" });
        res.status(200).json({ status: "ok", message: "Estado eliminado" });
    } catch (error) {
        console.error('deleteEstado database error:', error);
        res.status(500).json({ error: "Error al eliminar estado" });
    }
}