// Mock authentication system for development (no database required)
import bcrypt from 'bcryptjs';
import { generarToken } from '../modules/helpers/adminTokens.js';

// In-memory user storage for development
const mockUsers = [
    {
        idUsuario: 1,
        nombre_usuario: 'Administrador Sistema',
        correo_usuario: 'admin@interpolice.com',
        password_usuario: '$2b$10$nSzkATnTM7f7SpPgUytwIOb3GZbz66pTihzlLalqqgKqSKS/aK1ni', // admin123456 properly hashed
        rol_usuario: 'admin',
        telefono_usuario: '555-0123',
        fecha_usuario: new Date('2024-01-01'),
        foto_usuario: null
    },
    {
        idUsuario: 2,
        nombre_usuario: 'Usuario Policía',
        correo_usuario: 'policia@interpolice.com',
        password_usuario: '$2b$10$nSzkATnTM7f7SpPgUytwIOb3GZbz66pTihzlLalqqgKqSKS/aK1ni', // admin123456 properly hashed
        rol_usuario: 'policia',
        telefono_usuario: '555-0124',
        fecha_usuario: new Date('2024-01-01'),
        foto_usuario: null
    }
];

export async function mockLogin(correo_usuario, password_usuario) {
    console.log('🔐 Mock Login attempt for:', correo_usuario);
    console.log('🔑 Password provided:', password_usuario);
    
    // Find user by email
    const user = mockUsers.find(u => u.correo_usuario === correo_usuario);
    
    if (!user) {
        console.log('❌ User not found in mock data');
        console.log('📋 Available users:', mockUsers.map(u => u.correo_usuario));
        return null;
    }
    
    console.log('✅ User found:', user.nombre_usuario);
    console.log('🔍 Comparing passwords...');
    
    // Check password with bcrypt
    const isValidPassword = await bcrypt.compare(password_usuario, user.password_usuario);
    
    console.log('🔑 Password comparison result:', isValidPassword);
    
    if (!isValidPassword) {
        console.log('❌ Invalid password');
        return null;
    }
    
    console.log('✅ Login successful for:', user.nombre_usuario);
    
    // Generate token
    const token = generarToken({ 
        idUsuario: user.idUsuario, 
        rol_usuario: user.rol_usuario 
    });
    
    // Return user without password
    const { password_usuario: _, ...userWithoutPassword } = user;
    
    return {
        status: 'ok',
        usuario: userWithoutPassword,
        token
    };
}

export async function mockCreateUser(userData) {
    console.log('👤 Mock Create User:', userData);
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.correo_usuario === userData.correo_usuario);
    
    if (existingUser) {
        throw new Error('El correo ya está en uso');
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(userData.password_usuario, 10);
    
    // Create new user
    const newUser = {
        idUsuario: mockUsers.length + 1,
        nombre_usuario: userData.nombre_usuario,
        correo_usuario: userData.correo_usuario,
        password_usuario: hashedPassword,
        rol_usuario: userData.rol_usuario || 'general',
        telefono_usuario: userData.telefono_usuario || null,
        fecha_usuario: new Date(),
        foto_usuario: null
    };
    
    // Add to mock storage
    mockUsers.push(newUser);
    
    console.log('✅ User created successfully:', newUser.correo_usuario);
    
    // Return user without password
    const { password_usuario: _, ...userWithoutPassword } = newUser;
    return {
        status: 'ok',
        data: userWithoutPassword
    };
}

export function mockGetUsers() {
    console.log('📋 Mock Get Users - returning', mockUsers.length, 'users');
    
    // Return users without passwords
    const usersWithoutPasswords = mockUsers.map(user => {
        const { password_usuario: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    });
    
    return {
        status: 'ok',
        data: usersWithoutPasswords
    };
}

export function mockGetUserById(id) {
    console.log('👤 Mock Get User by ID:', id);
    
    const user = mockUsers.find(u => u.idUsuario == id);
    
    if (!user) {
        return null;
    }
    
    // Return user without password
    const { password_usuario: _, ...userWithoutPassword } = user;
    return {
        status: 'ok',
        data: userWithoutPassword
    };
}