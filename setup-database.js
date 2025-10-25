// Script para configurar la base de datos de Supabase
const { createClient } = require('@supabase/supabase-js');

// Configuración de Supabase
const supabaseUrl = 'https://mhwzrnyphpogcwvmnini.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1od3pybnlwaHBvZ2N3dm1uaW5pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEzNjQ1NTQsImV4cCI6MjA3Njk0MDU1NH0.t0YbbuDWHZBMmggPeYI9Af52ddAJpstlfcYV7MLDomA';

// Crear cliente de Supabase
const supabase = createClient(supabaseUrl, supabaseKey);

// SQL para crear las tablas necesarias
const createTablesSQL = `
-- Tabla de tipos de residuos
CREATE TABLE IF NOT EXISTS waste_types (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  description TEXT,
  color VARCHAR(7),
  icon VARCHAR(10),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de registros de residuos
CREATE TABLE IF NOT EXISTS waste_registrations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  waste_type_id UUID REFERENCES waste_types(id),
  quantity DECIMAL(10,2) NOT NULL,
  unit VARCHAR(10) NOT NULL,
  source VARCHAR(255) NOT NULL,
  location JSONB NOT NULL,
  quality VARCHAR(20) NOT NULL,
  notes TEXT,
  photos TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de rutas de recolección
CREATE TABLE IF NOT EXISTS collection_routes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  role VARCHAR(20) DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insertar datos iniciales de tipos de residuos
INSERT INTO waste_types (name, category, description, color, icon) VALUES
('Residuos Orgánicos', 'organico', 'Restos de comida, cáscaras, residuos vegetales', '#4caf50', '🌱'),
('Plásticos', 'reciclable', 'Botellas, envases, bolsas de plástico', '#2196f3', '♻️'),
('Residuos Peligrosos', 'peligroso', 'Productos químicos, baterías, medicamentos', '#f44336', '⚠️'),
('Papel y Cartón', 'reciclable', 'Periódicos, cajas, documentos', '#ff9800', '📄'),
('Metales', 'reciclable', 'Latas, chatarra, objetos metálicos', '#607d8b', '🔧'),
('Vidrio', 'reciclable', 'Botellas, frascos, cristales', '#795548', '🍶')
ON CONFLICT (name) DO NOTHING;

-- Insertar rutas de ejemplo
INSERT INTO collection_routes (name, description, status) VALUES
('Ruta Norte', 'Recolección en la zona norte de la ciudad', 'active'),
('Ruta Sur', 'Recolección en la zona sur de la ciudad', 'active'),
('Ruta Este', 'Recolección en la zona este de la ciudad', 'active'),
('Ruta Oeste', 'Recolección en la zona oeste de la ciudad', 'active')
ON CONFLICT (name) DO NOTHING;
`;

async function setupDatabase() {
  console.log('🚀 Configurando base de datos de Agrovicamp...');
  
  try {
    // Ejecutar el SQL para crear las tablas
    const { data, error } = await supabase.rpc('exec_sql', { sql: createTablesSQL });
    
    if (error) {
      console.log('⚠️ Error al ejecutar SQL:', error.message);
      console.log('💡 Intentando método alternativo...');
      
      // Método alternativo: crear tablas una por una
      await createTablesIndividually();
    } else {
      console.log('✅ Base de datos configurada exitosamente!');
    }
    
    // Verificar que las tablas se crearon
    await verifyTables();
    
  } catch (err) {
    console.log('❌ Error general:', err.message);
    console.log('💡 Es posible que necesites crear las tablas manualmente en el panel de Supabase');
  }
}

async function createTablesIndividually() {
  console.log('📝 Creando tablas individualmente...');
  
  // Crear tabla waste_types
  const { error: wasteTypesError } = await supabase
    .from('waste_types')
    .select('*')
    .limit(1);
    
  if (wasteTypesError && wasteTypesError.message.includes('relation "waste_types" does not exist')) {
    console.log('⚠️ La tabla waste_types no existe. Necesitas crearla manualmente en Supabase.');
    console.log('📋 SQL para crear la tabla:');
    console.log(`
CREATE TABLE waste_types (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  description TEXT,
  color VARCHAR(7),
  icon VARCHAR(10),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
    `);
  }
}

async function verifyTables() {
  console.log('🔍 Verificando tablas...');
  
  const tables = ['waste_types', 'waste_registrations', 'collection_routes', 'users'];
  
  for (const table of tables) {
    try {
      const { error } = await supabase.from(table).select('*').limit(1);
      if (error) {
        console.log(`❌ Tabla ${table}: ${error.message}`);
      } else {
        console.log(`✅ Tabla ${table}: OK`);
      }
    } catch (err) {
      console.log(`❌ Tabla ${table}: Error de conexión`);
    }
  }
}

// Ejecutar la configuración
setupDatabase();
