// Mock data for amonestaciones module when database is not available
const mockAmonestaciones = [
    {
        id: 1,
        ciudadano_id: 1,
        tipo: 'verbal',
        gravedad: 'leve',
        fecha: '2024-01-10',
        motivo: 'Alteración del orden público en una cantina de Mos Eisley'
    },
    {
        id: 2,
        ciudadano_id: 2,
        tipo: 'escrita',
        gravedad: 'moderada', 
        fecha: '2024-01-18',
        motivo: 'Participación en manifestación no autorizada en Coruscant'
    },
    {
        id: 3,
        ciudadano_id: 1,
        tipo: 'multa',
        gravedad: 'grave',
        fecha: '2024-02-05',
        motivo: 'Conducción imprudente de speeder en zona residencial'
    },
    {
        id: 4,
        ciudadano_id: 3,
        tipo: 'advertencia',
        gravedad: 'leve',
        fecha: '2024-02-15',
        motivo: 'Incumplimiento de protocolo de seguridad en puerto espacial'
    }
];

let nextId = 5;

export function mockGetAllAmonestaciones() {
    console.log('📊 Using mock amonestaciones data');
    return {
        status: 'ok',
        data: mockAmonestaciones
    };
}

export function mockGetAmonestacionById(id) {
    console.log(`📊 Using mock amonestacion data for ID: ${id}`);
    const amonestacion = mockAmonestaciones.find(a => a.id == id);
    return amonestacion ? { status: 'ok', data: amonestacion } : null;
}

export function mockCreateAmonestacion(amonestacionData) {
    console.log('📊 Creating mock amonestacion:', amonestacionData);
    const newAmonestacion = {
        id: nextId++,
        ciudadano_id: parseInt(amonestacionData.ciudadano_id),
        tipo: amonestacionData.tipo,
        gravedad: amonestacionData.gravedad || 'leve',
        fecha: amonestacionData.fecha,
        motivo: amonestacionData.motivo
    };
    
    mockAmonestaciones.push(newAmonestacion);
    
    return {
        status: 'ok',
        data: newAmonestacion
    };
}

export function mockUpdateAmonestacion(id, amonestacionData) {
    console.log(`📊 Updating mock amonestacion ID: ${id}`, amonestacionData);
    const index = mockAmonestaciones.findIndex(a => a.id == id);
    
    if (index === -1) {
        return { status: 'error', error: 'Amonestación no encontrada' };
    }
    
    mockAmonestaciones[index] = {
        ...mockAmonestaciones[index],
        ciudadano_id: parseInt(amonestacionData.ciudadano_id),
        tipo: amonestacionData.tipo,
        gravedad: amonestacionData.gravedad || 'leve',
        fecha: amonestacionData.fecha,
        motivo: amonestacionData.motivo
    };
    
    return {
        status: 'ok',
        data: mockAmonestaciones[index]
    };
}

export function mockDeleteAmonestacion(id) {
    console.log(`📊 Deleting mock amonestacion ID: ${id}`);
    const index = mockAmonestaciones.findIndex(a => a.id == id);
    
    if (index === -1) {
        return { status: 'error', error: 'Amonestación no encontrada' };
    }
    
    const deletedAmonestacion = mockAmonestaciones.splice(index, 1)[0];
    
    return {
        status: 'ok',
        data: { id: deletedAmonestacion.id }
    };
}