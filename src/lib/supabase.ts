import { createClient } from '@supabase/supabase-js';

// Configuración de Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Validar que las variables de entorno estén configuradas
if (!supabaseUrl || !supabaseKey) {
  console.warn('⚠️ Variables de entorno de Supabase no configuradas');
  console.warn('Por favor, configura NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY en tu archivo .env.local');
}

// Crear cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseKey);

// Configuración adicional
export const config = {
  appName: process.env.NEXT_PUBLIC_APP_NAME || 'Agrovicamp - Gestión de Residuos',
  appVersion: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
  environment: process.env.NODE_ENV || 'development',
  mapApiKey: process.env.NEXT_PUBLIC_MAP_API_KEY || '',
  fcmServerKey: process.env.NEXT_PUBLIC_FCM_SERVER_KEY || '',
  gaTrackingId: process.env.NEXT_PUBLIC_GA_TRACKING_ID || '',
};

// Función para verificar la conexión
export const checkSupabaseConnection = async () => {
  try {
    const { data, error } = await supabase.from('waste_types').select('count').limit(1);
    if (error) {
      console.error('❌ Error de conexión a Supabase:', error.message);
      return false;
    }
    // Conexión a Supabase exitosa
    return true;
  } catch (err) {
    console.error('❌ Error de conexión a Supabase:', err);
    return false;
  }
};

// Función para obtener información del proyecto
export const getProjectInfo = () => {
  return {
    name: config.appName,
    version: config.appVersion,
    environment: config.environment,
    supabaseUrl: supabaseUrl ? 'Configurado' : 'No configurado',
    supabaseKey: supabaseKey ? 'Configurado' : 'No configurado',
  };
};

// Cliente para uso en el servidor (Server Components)
export const createServerClient = () => {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
};
