// Script de prueba para verificar la conexión a Supabase
const { createClient } = require('@supabase/supabase-js');

// Configuración de Supabase
const supabaseUrl = 'https://mhwzrnyphpogcwvmnini.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1od3pybnlwaHBvZ2N3dm1uaW5pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEzNjQ1NTQsImV4cCI6MjA3Njk0MDU1NH0.t0YbbuDWHZBMmggPeYI9Af52ddAJpstlfcYV7MLDomA';

// Crear cliente de Supabase
const supabase = createClient(supabaseUrl, supabaseKey);

// Función para probar la conexión
async function testConnection() {
  console.log('🔍 Probando conexión a Supabase...');
  console.log('URL:', supabaseUrl);
  console.log('Key:', supabaseKey.substring(0, 20) + '...');
  
  try {
    // Intentar hacer una consulta simple
    const { data, error } = await supabase
      .from('waste_types')
      .select('*')
      .limit(1);
    
    if (error) {
      console.log('❌ Error de conexión:', error.message);
      console.log('💡 Esto puede ser normal si la tabla no existe aún');
    } else {
      console.log('✅ Conexión exitosa!');
      console.log('📊 Datos recibidos:', data);
    }
  } catch (err) {
    console.log('❌ Error general:', err.message);
  }
}

// Ejecutar la prueba
testConnection();
