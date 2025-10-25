'use client'

import React from 'react';
import { Box, Typography, Chip } from '@mui/material';

interface SimulatedMapProps {
  markers: Array<{
    id: string;
    position: { lat: number; lng: number };
    title: string;
    type: 'pickup' | 'delivery' | 'warehouse' | 'depot';
    info?: string;
  }>;
  routes: Array<{
    id: string;
    path: Array<{ lat: number; lng: number }>;
    color: string;
    name?: string;
  }>;
  onMarkerClick?: (marker: any) => void;
  height?: string | number;
  width?: string | number;
  className?: string;
}

const SimulatedMap: React.FC<SimulatedMapProps> = ({
  markers = [],
  routes = [],
  onMarkerClick,
  height = '400px',
  width = '100%',
  className,
}) => {
  return (
    <Box
      sx={{
        height,
        width,
        borderRadius: 1,
        overflow: 'hidden',
        border: '1px solid #ddd',
        position: 'relative',
        background: 'linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 50%, #a5d6a7 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      className={className}
    >
      {/* Mapa simulado con calles y puntos de interés */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: '100%',
          backgroundImage: `
            /* Calles principales */
            linear-gradient(90deg, transparent 48%, #666 48%, #666 52%, transparent 52%),
            linear-gradient(0deg, transparent 48%, #666 48%, #666 52%, transparent 52%),
            /* Calles secundarias */
            linear-gradient(45deg, transparent 49%, #999 49%, #999 51%, transparent 51%),
            linear-gradient(-45deg, transparent 49%, #999 49%, #999 51%, transparent 51%),
            /* Patrón de cuadrícula sutil */
            linear-gradient(90deg, transparent 98%, rgba(0,0,0,0.1) 98%, rgba(0,0,0,0.1) 100%),
            linear-gradient(0deg, transparent 98%, rgba(0,0,0,0.1) 98%, rgba(0,0,0,0.1) 100%)
          `,
          backgroundSize: '100px 100px, 100px 100px, 50px 50px, 50px 50px, 20px 20px, 20px 20px',
          backgroundPosition: '0 0, 0 0, 0 0, 0 0, 0 0, 0 0',
        }}
      >
        {/* Marcadores simulados con mejor posicionamiento */}
        {markers.map((marker, index) => {
          const positions = [
            { left: '15%', top: '25%' },
            { left: '35%', top: '15%' },
            { left: '55%', top: '35%' },
            { left: '75%', top: '20%' },
            { left: '25%', top: '45%' },
            { left: '45%', top: '60%' },
            { left: '65%', top: '55%' },
            { left: '85%', top: '70%' },
          ];
          const pos = positions[index % positions.length];
          
          return (
            <Box
              key={marker.id}
              onClick={() => onMarkerClick?.(marker)}
              sx={{
                position: 'absolute',
                left: pos.left,
                top: pos.top,
                width: 28,
                height: 28,
                borderRadius: '50%',
                backgroundColor: marker.type === 'pickup' ? '#4caf50' :
                               marker.type === 'delivery' ? '#ff9800' :
                               marker.type === 'warehouse' ? '#2196f3' : '#9c27b0',
                border: '3px solid white',
                boxShadow: '0 3px 6px rgba(0,0,0,0.3)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                color: 'white',
                fontWeight: 'bold',
                '&:hover': {
                  transform: 'scale(1.3)',
                  zIndex: 10,
                  boxShadow: '0 5px 10px rgba(0,0,0,0.4)',
                },
                transition: 'all 0.3s ease',
              }}
              title={marker.title}
            >
              {marker.type === 'pickup' ? '📦' : 
               marker.type === 'delivery' ? '🚚' : 
               marker.type === 'warehouse' ? '🏭' : '📍'}
            </Box>
          );
        })}

        {/* Rutas simuladas con mejor visualización */}
        {routes.map((route, index) => {
          const routePaths = [
            { left: '10%', top: '20%', width: '30%', height: '40%' },
            { left: '40%', top: '10%', width: '35%', height: '50%' },
            { left: '60%', top: '30%', width: '30%', height: '45%' },
          ];
          const path = routePaths[index % routePaths.length];
          
          return (
            <Box
              key={route.id}
              sx={{
                position: 'absolute',
                left: path.left,
                top: path.top,
                width: path.width,
                height: path.height,
                border: `4px solid ${route.color}`,
                borderStyle: 'dashed',
                borderRadius: '20px',
                opacity: 0.8,
                animation: 'routePulse 3s infinite',
                '@keyframes routePulse': {
                  '0%': { opacity: 0.6, transform: 'scale(1)' },
                  '50%': { opacity: 1, transform: 'scale(1.02)' },
                  '100%': { opacity: 0.6, transform: 'scale(1)' },
                },
              }}
            />
          );
        })}

        {/* Información central mejorada */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            padding: 3,
            borderRadius: 3,
            textAlign: 'center',
            boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
            border: '2px solid #e0e0e0',
          }}
        >
          <Typography variant="h5" color="primary" gutterBottom sx={{ fontWeight: 'bold' }}>
            🗺️ Mapa de Rutas Agrovicamp
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
            Modo de desarrollo - Mapa simulado
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Chip 
              label={`${markers.length} Puntos`} 
              size="small" 
              color="primary" 
              variant="outlined"
            />
            <Chip 
              label={`${routes.length} Rutas`} 
              size="small" 
              color="secondary" 
              variant="outlined"
            />
          </Box>
        </Box>
      </Box>

      {/* Leyenda mejorada */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 15,
          left: 15,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          padding: 2,
          borderRadius: 2,
          display: 'flex',
          gap: 3,
          fontSize: '14px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          border: '1px solid #e0e0e0',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: '#4caf50' }} />
          <Typography variant="caption" sx={{ fontWeight: 500 }}>Recolección</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: '#ff9800' }} />
          <Typography variant="caption" sx={{ fontWeight: 500 }}>Entrega</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: '#2196f3' }} />
          <Typography variant="caption" sx={{ fontWeight: 500 }}>Almacén</Typography>
        </Box>
      </Box>

      {/* Botón de información */}
      <Box
        sx={{
          position: 'absolute',
          top: 15,
          right: 15,
          backgroundColor: 'rgba(46, 125, 50, 0.9)',
          color: 'white',
          padding: 1,
          borderRadius: '50%',
          width: 40,
          height: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          '&:hover': {
            backgroundColor: 'rgba(46, 125, 50, 1)',
            transform: 'scale(1.1)',
          },
          transition: 'all 0.2s ease',
        }}
        title="Mapa simulado - Para usar Google Maps real, configura la API key"
      >
        <Typography variant="h6">ℹ️</Typography>
      </Box>
    </Box>
  );
};

export default SimulatedMap;
