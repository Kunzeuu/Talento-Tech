import { supabase } from '../lib/supabase';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  error?: string;
}

class AuthService {
  // Simular autenticación (en producción usarías Supabase Auth)
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Buscar usuario en la base de datos
      const { data: user, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single();

      if (error || !user) {
        return {
          success: false,
          error: 'Credenciales inválidas'
        };
      }

      // En producción, aquí verificarías la contraseña con hash
      // Por ahora, solo verificamos que el email existe
      if (email === 'admin@agrovicamp.com' && password === 'admin123456') {
        return {
          success: true,
          user: user as User
        };
      }

      // Para otros usuarios, simular verificación
      if (password.length >= 6) {
        return {
          success: true,
          user: user as User
        };
      }

      return {
        success: false,
        error: 'Contraseña incorrecta'
      };

    } catch (error) {
      console.error('Error en login:', error);
      return {
        success: false,
        error: 'Error interno del servidor'
      };
    }
  }

  async register(email: string, password: string, name: string): Promise<AuthResponse> {
    try {
      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Verificar si el usuario ya existe
      const { data: existingUser } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single();

      if (existingUser) {
        return {
          success: false,
          error: 'El usuario ya existe'
        };
      }

      // Crear nuevo usuario
      const { data: newUser, error } = await supabase
        .from('users')
        .insert([{
          email,
          name,
          role: 'user' // Por defecto es usuario normal
        }])
        .select()
        .single();

      if (error) {
        return {
          success: false,
          error: 'Error al crear el usuario'
        };
      }

      return {
        success: true,
        user: newUser as User
      };

    } catch (error) {
      console.error('Error en registro:', error);
      return {
        success: false,
        error: 'Error interno del servidor'
      };
    }
  }

  async logout(): Promise<void> {
    // Limpiar datos de sesión local
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }

  // Obtener usuario actual desde localStorage
  getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;
    
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        return JSON.parse(userData);
      } catch {
        return null;
      }
    }
    return null;
  }

  // Verificar si el usuario es administrador
  isAdmin(user?: User): boolean {
    const currentUser = user || this.getCurrentUser();
    return currentUser?.role === 'admin';
  }

  // Guardar usuario en localStorage
  saveUser(user: User): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(user));
    }
  }
}

export const authService = new AuthService();
