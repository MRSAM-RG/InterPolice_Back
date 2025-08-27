// Mock ciudadanos system for development (no database required)

// In-memory ciudadanos storage for development
const mockCiudadanos = [
    {
        codigo: 1,
        nombre: 'Luke',
        apellido: 'Skywalker', 
        apodo: 'Jedi',
        fecha_nacimiento: '1977-05-25',
        planeta_origen: 'Tatooine',
        planeta_residencia: 'Dagobah',
        foto: null,
        codigo_qr: 'QR001',
        estado_id_estado: 1
    },
    {
        codigo: 2,
        nombre: 'Princess',
        apellido: 'Leia',
        apodo: 'Rebel Leader',
        fecha_nacimiento: '1977-05-25',
        planeta_origen: 'Alderaan',
        planeta_residencia: 'Yavin 4',
        foto: null,
        codigo_qr: 'QR002',
        estado_id_estado: 1
    },
    {
        codigo: 3,
        nombre: 'Han',
        apellido: 'Solo',
        apodo: 'Smuggler',
        fecha_nacimiento: '1942-07-13',
        planeta_origen: 'Corellia',
        planeta_residencia: 'Millennium Falcon',
        foto: null,
        codigo_qr: 'QR003',
        estado_id_estado: 1
    },
    {
        codigo: 4,
        nombre: 'Darth',
        apellido: 'Vader',
        apodo: 'Dark Lord',
        fecha_nacimiento: '1941-09-25',
        planeta_origen: 'Tatooine',
        planeta_residencia: 'Death Star',
        foto: null,
        codigo_qr: 'QR004',
        estado_id_estado: 2
    }
];

export function mockGetAllCiudadanos() {
    console.log('📋 Mock Get All Ciudadanos - returning', mockCiudadanos.length, 'ciudadanos');
    return {
        status: 'ok',
        data: mockCiudadanos
    };
}

export function mockGetCiudadanoById(id) {
    console.log('👤 Mock Get Ciudadano by ID:', id);
    
    const ciudadano = mockCiudadanos.find(c => c.codigo == id);
    
    if (!ciudadano) {
        return null;
    }
    
    return {
        status: 'ok',
        data: ciudadano
    };
}

export function mockCreateCiudadano(ciudadanoData) {
    console.log('👤 Mock Create Ciudadano:', ciudadanoData);
    
    const newCiudadano = {
        codigo: mockCiudadanos.length + 1,
        nombre: ciudadanoData.nombre || '',
        apellido: ciudadanoData.apellido || '',
        apodo: ciudadanoData.apodo || '',
        fecha_nacimiento: ciudadanoData.fecha_nacimiento || null,
        planeta_origen: ciudadanoData.planeta_origen || '',
        planeta_residencia: ciudadanoData.planeta_residencia || '',
        foto: ciudadanoData.foto || null,
        codigo_qr: ciudadanoData.codigo_qr || `QR${String(mockCiudadanos.length + 1).padStart(3, '0')}`,
        estado_id_estado: ciudadanoData.estado_id_estado || 1
    };
    
    // Add to mock storage
    mockCiudadanos.push(newCiudadano);
    
    console.log('✅ Ciudadano created successfully:', newCiudadano.nombre, newCiudadano.apellido);
    
    return {
        status: 'ok',
        data: newCiudadano
    };
}

export function mockUpdateCiudadano(id, ciudadanoData) {
    console.log('✏️ Mock Update Ciudadano ID:', id, 'with data:', ciudadanoData);
    
    const index = mockCiudadanos.findIndex(c => c.codigo == id);
    
    if (index === -1) {
        throw new Error('Ciudadano no encontrado');
    }
    
    // Update the ciudadano
    mockCiudadanos[index] = {
        ...mockCiudadanos[index],
        ...ciudadanoData,
        codigo: parseInt(id) // Keep original ID
    };
    
    console.log('✅ Ciudadano updated successfully');
    
    return {
        status: 'ok',
        data: mockCiudadanos[index]
    };
}

export function mockDeleteCiudadano(id) {
    console.log('🗑️ Mock Delete Ciudadano ID:', id);
    
    const index = mockCiudadanos.findIndex(c => c.codigo == id);
    
    if (index === -1) {
        throw new Error('Ciudadano no encontrado');
    }
    
    // Remove from mock storage
    mockCiudadanos.splice(index, 1);
    
    console.log('✅ Ciudadano deleted successfully');
    
    return {
        status: 'ok',
        data: { codigo: id }
    };
}