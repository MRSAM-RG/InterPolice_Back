// Mock data for delitos module when database is not available
const mockDelitos = [
    {
        id: 1,
        ciudadano_id: 1,
        tipo: 'hurto',
        fecha: '2024-01-15',
        descripcion: 'Hurto de nave espacial menor en el sector 7 de Tatooine'
    },
    {
        id: 2,
        ciudadano_id: 2,
        tipo: 'agresion',
        fecha: '2024-01-20',
        descripcion: 'Agresión durante una disputa en una cantina de Mos Eisley'
    },
    {
        id: 3,
        ciudadano_id: 1,
        tipo: 'fraude',
        fecha: '2024-02-01',
        descripcion: 'Fraude en el comercio de droides en el mercado negro'
    },
    {
        id: 4,
        ciudadano_id: 3,
        tipo: 'vandalismo',
        fecha: '2024-02-10',
        descripcion: 'Vandalismo en instalaciones imperiales en Coruscant'
    }
];

let nextId = 5;

export function mockGetAllDelitos() {
    console.log('📊 Using mock delitos data');
    return {
        status: 'ok',
        data: mockDelitos
    };
}

export function mockGetDelitoById(id) {
    console.log(`📊 Using mock delito data for ID: ${id}`);
    const delito = mockDelitos.find(d => d.id == id);
    return delito ? { status: 'ok', data: delito } : null;
}

export function mockCreateDelito(delitoData) {
    console.log('📊 Creating mock delito:', delitoData);
    const newDelito = {
        id: nextId++,
        ciudadano_id: parseInt(delitoData.ciudadano_id),
        tipo: delitoData.tipo,
        fecha: delitoData.fecha,
        descripcion: delitoData.descripcion
    };
    
    mockDelitos.push(newDelito);
    
    return {
        status: 'ok',
        data: newDelito
    };
}

export function mockUpdateDelito(id, delitoData) {
    console.log(`📊 Updating mock delito ID: ${id}`, delitoData);
    const index = mockDelitos.findIndex(d => d.id == id);
    
    if (index === -1) {
        return { status: 'error', error: 'Delito no encontrado' };
    }
    
    mockDelitos[index] = {
        ...mockDelitos[index],
        ciudadano_id: parseInt(delitoData.ciudadano_id),
        tipo: delitoData.tipo,
        fecha: delitoData.fecha,
        descripcion: delitoData.descripcion
    };
    
    return {
        status: 'ok',
        data: mockDelitos[index]
    };
}

export function mockDeleteDelito(id) {
    console.log(`📊 Deleting mock delito ID: ${id}`);
    const index = mockDelitos.findIndex(d => d.id == id);
    
    if (index === -1) {
        return { status: 'error', error: 'Delito no encontrado' };
    }
    
    const deletedDelito = mockDelitos.splice(index, 1)[0];
    
    return {
        status: 'ok',
        data: { id: deletedDelito.id }
    };
}