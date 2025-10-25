// Utilidad para probar la integración del dashboard con Supabase

import { supabase } from '@/lib/supabase';

export const testDashboardIntegration = async () => {
  console.log('🧪 Iniciando pruebas de integración del dashboard...');

  try {
    // 1. Probar conexión a Supabase
    console.log('1. Probando conexión a Supabase...');
    const { data: connectionTest, error: connectionError } = await supabase
      .from('waste_types')
      .select('count')
      .limit(1);

    if (connectionError) {
      console.error('❌ Error de conexión:', connectionError);
      return false;
    }
    console.log('✅ Conexión a Supabase exitosa');

    // 2. Probar inserción de datos de prueba
    console.log('2. Probando inserción de datos de prueba...');
    
    // Insertar un registro de residuo de prueba
    const testWasteRegistration = {
      waste_type_id: 'test-type-1',
      quantity: 100,
      unit: 'kg',
      source: 'Prueba de integración',
      location: {
        lat: 4.6097,
        lng: -74.0817,
        address: 'Bogotá, Colombia',
        zone: 'Centro'
      },
      quality: 'buena',
      status: 'pendiente',
      collected_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    const { data: wasteData, error: wasteError } = await supabase
      .from('waste_registrations')
      .insert([testWasteRegistration])
      .select()
      .single();

    if (wasteError) {
      console.error('❌ Error insertando registro de residuo:', wasteError);
      return false;
    }
    console.log('✅ Registro de residuo insertado:', wasteData.id);

    // 3. Probar actualización de datos
    console.log('3. Probando actualización de datos...');
    const { data: updateData, error: updateError } = await supabase
      .from('waste_registrations')
      .update({ 
        status: 'recolectado',
        updated_at: new Date().toISOString()
      })
      .eq('id', wasteData.id)
      .select()
      .single();

    if (updateError) {
      console.error('❌ Error actualizando registro:', updateError);
      return false;
    }
    console.log('✅ Registro actualizado correctamente');

    // 4. Probar consulta de datos
    console.log('4. Probando consulta de datos...');
    const { data: queryData, error: queryError } = await supabase
      .from('waste_registrations')
      .select('*')
      .eq('id', wasteData.id)
      .single();

    if (queryError) {
      console.error('❌ Error consultando datos:', queryError);
      return false;
    }
    console.log('✅ Consulta exitosa:', queryData);

    // 5. Limpiar datos de prueba
    console.log('5. Limpiando datos de prueba...');
    const { error: deleteError } = await supabase
      .from('waste_registrations')
      .delete()
      .eq('id', wasteData.id);

    if (deleteError) {
      console.error('❌ Error eliminando datos de prueba:', deleteError);
      return false;
    }
    console.log('✅ Datos de prueba eliminados');

    console.log('🎉 Todas las pruebas de integración pasaron exitosamente');
    return true;

  } catch (error) {
    console.error('❌ Error en las pruebas de integración:', error);
    return false;
  }
};

// Función para probar las suscripciones en tiempo real
export const testRealtimeSubscriptions = () => {
  console.log('🔄 Probando suscripciones en tiempo real...');

  const subscription = supabase
    .channel('test_channel')
    .on('postgres_changes',
      { event: '*', schema: 'public', table: 'waste_registrations' },
      (payload) => {
        console.log('📡 Cambio detectado en tiempo real:', payload);
      }
    )
    .subscribe();

  // Desuscribirse después de 10 segundos
  setTimeout(() => {
    subscription.unsubscribe();
    console.log('✅ Prueba de suscripción completada');
  }, 10000);

  return subscription;
};

// Función para generar datos de prueba
export const generateTestData = async () => {
  console.log('📊 Generando datos de prueba para el dashboard...');

  try {
    // Generar registros de residuos de prueba
    const testWasteRegistrations = Array.from({ length: 5 }, (_, i) => ({
      waste_type_id: `test-type-${i + 1}`,
      quantity: Math.floor(Math.random() * 500) + 100,
      unit: 'kg',
      source: `Fuente de prueba ${i + 1}`,
      location: {
        lat: 4.6097 + (Math.random() - 0.5) * 0.1,
        lng: -74.0817 + (Math.random() - 0.5) * 0.1,
        address: `Dirección de prueba ${i + 1}`,
        zone: ['Norte', 'Sur', 'Este', 'Oeste', 'Centro'][i]
      },
      quality: ['excelente', 'buena', 'regular', 'mala'][Math.floor(Math.random() * 4)],
      status: ['pendiente', 'recolectado', 'en_transito', 'procesado'][Math.floor(Math.random() * 4)],
      collected_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date().toISOString()
    }));

    const { data: wasteData, error: wasteError } = await supabase
      .from('waste_registrations')
      .insert(testWasteRegistrations)
      .select();

    if (wasteError) {
      console.error('❌ Error generando datos de residuos:', wasteError);
      return false;
    }

    console.log(`✅ Generados ${wasteData.length} registros de residuos de prueba`);
    return true;

  } catch (error) {
    console.error('❌ Error generando datos de prueba:', error);
    return false;
  }
};
