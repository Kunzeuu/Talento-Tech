'use client'

import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Alert,
  CircularProgress,
  Divider,
} from '@mui/material';
import {
  PlayArrow as PlayIcon,
  Stop as StopIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { 
  testDashboardIntegration, 
  testRealtimeSubscriptions, 
  generateTestData 
} from '@/utils/testDashboardIntegration';

interface DashboardTestPanelProps {
  onRefresh: () => void;
}

export const DashboardTestPanel: React.FC<DashboardTestPanelProps> = ({ onRefresh }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<{
    integration: boolean | null;
    realtime: boolean | null;
    dataGeneration: boolean | null;
  }>({
    integration: null,
    realtime: null,
    dataGeneration: null
  });
  const [messages, setMessages] = useState<string[]>([]);

  const addMessage = (message: string) => {
    setMessages(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const runIntegrationTest = async () => {
    setIsRunning(true);
    addMessage('Iniciando prueba de integración...');
    
    try {
      const result = await testDashboardIntegration();
      setTestResults(prev => ({ ...prev, integration: result }));
      addMessage(result ? '✅ Prueba de integración exitosa' : '❌ Prueba de integración falló');
    } catch (error) {
      addMessage(`❌ Error en prueba de integración: ${error}`);
      setTestResults(prev => ({ ...prev, integration: false }));
    } finally {
      setIsRunning(false);
    }
  };

  const runRealtimeTest = () => {
    addMessage('Iniciando prueba de suscripciones en tiempo real...');
    setTestResults(prev => ({ ...prev, realtime: true }));
    
    const subscription = testRealtimeSubscriptions();
    addMessage('✅ Prueba de suscripciones iniciada (10 segundos)');
    
    setTimeout(() => {
      setTestResults(prev => ({ ...prev, realtime: true }));
      addMessage('✅ Prueba de suscripciones completada');
    }, 10000);
  };

  const runDataGeneration = async () => {
    setIsRunning(true);
    addMessage('Generando datos de prueba...');
    
    try {
      const result = await generateTestData();
      setTestResults(prev => ({ ...prev, dataGeneration: result }));
      addMessage(result ? '✅ Datos de prueba generados' : '❌ Error generando datos');
      
      if (result) {
        onRefresh(); // Refrescar el dashboard
      }
    } catch (error) {
      addMessage(`❌ Error generando datos: ${error}`);
      setTestResults(prev => ({ ...prev, dataGeneration: false }));
    } finally {
      setIsRunning(false);
    }
  };

  const runAllTests = async () => {
    setIsRunning(true);
    setMessages([]);
    addMessage('🧪 Ejecutando todas las pruebas...');
    
    await runIntegrationTest();
    runRealtimeTest();
    await runDataGeneration();
    
    addMessage('🎉 Todas las pruebas completadas');
    setIsRunning(false);
  };

  const clearMessages = () => {
    setMessages([]);
  };

  return (
    <Card sx={{ mt: 2, border: '2px solid', borderColor: 'primary.main' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom color="primary">
          🧪 Panel de Pruebas del Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Prueba las funcionalidades de actualización en tiempo real y guardado de datos
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            startIcon={isRunning ? <CircularProgress size={20} /> : <PlayIcon />}
            onClick={runAllTests}
            disabled={isRunning}
            color="primary"
          >
            Ejecutar Todas las Pruebas
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<PlayIcon />}
            onClick={runIntegrationTest}
            disabled={isRunning}
          >
            Prueba de Integración
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<PlayIcon />}
            onClick={runRealtimeTest}
            disabled={isRunning}
          >
            Prueba Tiempo Real
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<PlayIcon />}
            onClick={runDataGeneration}
            disabled={isRunning}
          >
            Generar Datos
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={onRefresh}
            color="secondary"
          >
            Refrescar Dashboard
          </Button>
        </Box>

        {/* Estado de las pruebas */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Estado de las Pruebas:
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Alert 
              severity={testResults.integration === null ? 'info' : testResults.integration ? 'success' : 'error'}
              sx={{ minWidth: 'fit-content' }}
            >
              Integración: {testResults.integration === null ? 'No ejecutada' : testResults.integration ? 'Exitosa' : 'Falló'}
            </Alert>
            <Alert 
              severity={testResults.realtime === null ? 'info' : testResults.realtime ? 'success' : 'error'}
              sx={{ minWidth: 'fit-content' }}
            >
              Tiempo Real: {testResults.realtime === null ? 'No ejecutada' : testResults.realtime ? 'Exitosa' : 'Falló'}
            </Alert>
            <Alert 
              severity={testResults.dataGeneration === null ? 'info' : testResults.dataGeneration ? 'success' : 'error'}
              sx={{ minWidth: 'fit-content' }}
            >
              Datos: {testResults.dataGeneration === null ? 'No ejecutada' : testResults.dataGeneration ? 'Exitosa' : 'Falló'}
            </Alert>
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Log de mensajes */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="subtitle2">
              Log de Pruebas:
            </Typography>
            <Button size="small" onClick={clearMessages}>
              Limpiar
            </Button>
          </Box>
          <Box 
            sx={{ 
              backgroundColor: '#f5f5f5', 
              p: 2, 
              borderRadius: 1, 
              maxHeight: 200, 
              overflow: 'auto',
              fontFamily: 'monospace',
              fontSize: '0.875rem'
            }}
          >
            {messages.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                No hay mensajes de prueba aún
              </Typography>
            ) : (
              messages.map((message, index) => (
                <Typography key={index} variant="body2" sx={{ mb: 0.5 }}>
                  {message}
                </Typography>
              ))
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
