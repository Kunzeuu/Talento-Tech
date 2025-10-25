const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

async function startDevServer() {
  try {
    console.log('🔄 Verificando puerto 3000...');
    
    // Intentar matar cualquier proceso en el puerto 3000
    try {
      await execAsync('netstat -ano | findstr :3000');
      console.log('⚠️  Puerto 3000 en uso, liberando...');
      
      // En Windows, encontrar y matar el proceso
      const { stdout } = await execAsync('netstat -ano | findstr :3000');
      const lines = stdout.split('\n').filter(line => line.includes('LISTENING'));
      
      for (const line of lines) {
        const parts = line.trim().split(/\s+/);
        const pid = parts[parts.length - 1];
        if (pid && pid !== '0') {
          console.log(`🔪 Matando proceso ${pid}...`);
          try {
            await execAsync(`taskkill /F /PID ${pid}`);
            console.log(`✅ Proceso ${pid} terminado`);
          } catch (err) {
            console.log(`⚠️  No se pudo terminar proceso ${pid}:`, err.message);
          }
        }
      }
    } catch (err) {
      console.log('✅ Puerto 3000 libre');
    }
    
    // Esperar un momento para que se libere el puerto
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('🚀 Iniciando servidor en puerto 3000...');
    
    // Iniciar el servidor de desarrollo
    const child = exec('npm run dev', (error, stdout, stderr) => {
      if (error) {
        console.error('❌ Error al iniciar servidor:', error);
        return;
      }
    });
    
    child.stdout.on('data', (data) => {
      console.log(data.toString());
    });
    
    child.stderr.on('data', (data) => {
      console.error(data.toString());
    });
    
    // Manejar cierre del proceso
    process.on('SIGINT', () => {
      console.log('\n🛑 Cerrando servidor...');
      child.kill('SIGINT');
      process.exit(0);
    });
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

startDevServer();
