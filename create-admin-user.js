// Script para crear un usuario administrador en la base de datos
const { createClient } = require('@supabase/supabase-js');

// Configuración de Supabase
const supabaseUrl = 'https://mhwzrnyphpogcwvmnini.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1od3pybnlwaHBvZ2N3dm1uaW5pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEzNjQ1NTQsImV4cCI6MjA3Njk0MDU1NH0.t0YbbuDWHZBMmggPeYI9Af52ddAJpstlfcYV7MLDomA';

// Crear cliente de Supabase
const supabase = createClient(supabaseUrl, supabaseKey);

// Datos del usuario administrador
const adminUser = {
  email: 'admin@agrovicamp.com',
  name: 'Administrador Agrovicamp',
  role: 'admin',
  password: 'admin123456' // En producción, esto debería ser más seguro
};

async function createAdminUser() {
  console.log('🚀 Creando usuario administrador...');
  
  try {
    // Verificar si el usuario ya existe
    const { data: existingUser, error: checkError } = await supabase
      .from('users')
      .select('*')
      .eq('email', adminUser.email)
      .single();

    if (existingUser) {
      console.log('⚠️ El usuario administrador ya existe en la base de datos');
      console.log('📧 Email:', existingUser.email);
      console.log('👤 Nombre:', existingUser.name);
      console.log('🔑 Rol:', existingUser.role);
      return;
    }

    // Crear el usuario administrador
    const { data, error } = await supabase
      .from('users')
      .insert([{
        email: adminUser.email,
        name: adminUser.name,
        role: adminUser.role
      }])
      .select();

    if (error) {
      console.error('❌ Error al crear usuario administrador:', error.message);
      return;
    }

    console.log('✅ Usuario administrador creado exitosamente!');
    console.log('📧 Email:', data[0].email);
    console.log('👤 Nombre:', data[0].name);
    console.log('🔑 Rol:', data[0].role);
    console.log('🆔 ID:', data[0].id);
    console.log('');
    console.log('🔐 Credenciales de acceso:');
    console.log('Email: admin@agrovicamp.com');
    console.log('Contraseña: admin123456');
    console.log('');
    console.log('⚠️ IMPORTANTE: Cambia la contraseña después del primer inicio de sesión');

  } catch (err) {
    console.error('❌ Error general:', err.message);
  }
}

// Función para verificar la conexión
async function checkConnection() {
  try {
    const { data, error } = await supabase.from('users').select('count').limit(1);
    if (error) {
      console.error('❌ Error de conexión a Supabase:', error.message);
      return false;
    }
    console.log('✅ Conexión a Supabase exitosa');
    return true;
  } catch (err) {
    console.error('❌ Error de conexión a Supabase:', err);
    return false;
  }
}

// Función para listar todos los usuarios
async function listUsers() {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Error al obtener usuarios:', error.message);
      return;
    }

    console.log('👥 Usuarios en la base de datos:');
    console.log('================================');
    data.forEach((user, index) => {
      console.log(`${index + 1}. ${user.name} (${user.email}) - Rol: ${user.role}`);
    });
    console.log('================================');

  } catch (err) {
    console.error('❌ Error al listar usuarios:', err.message);
  }
}

// Función principal
async function main() {
  console.log('🌱 Agrovicamp - Gestión de Usuarios');
  console.log('=====================================');
  
  // Verificar conexión
  const isConnected = await checkConnection();
  if (!isConnected) {
    console.log('❌ No se pudo conectar a la base de datos');
    return;
  }

  // Crear usuario administrador
  await createAdminUser();
  
  console.log('');
  
  // Listar todos los usuarios
  await listUsers();
}

// Ejecutar el script
main();
