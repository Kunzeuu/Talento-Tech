'use client'

import React, { useEffect, useRef, useState } from 'react';
import { Box, CircularProgress, Alert, Typography } from '@mui/material';
import SimulatedMap from './SimulatedMap';

interface GoogleMapProps {
  center: {
    lat: number;
    lng: number;
  };
  zoom?: number;
  markers?: Array<{
    id: string;
    position: { lat: number; lng: number };
    title: string;
    type: 'pickup' | 'delivery' | 'warehouse' | 'depot';
    info?: string;
  }>;
  routes?: Array<{
    id: string;
    path: Array<{ lat: number; lng: number }>;
    color: string;
    strokeWeight: number;
  }>;
  onMarkerClick?: (marker: any) => void;
  onMapClick?: (event: any) => void;
  height?: string | number;
  width?: string | number;
  className?: string;
}

const GoogleMap: React.FC<GoogleMapProps> = ({
  center,
  zoom = 10,
  markers = [],
  routes = [],
  onMarkerClick,
  onMapClick,
  height = '400px',
  width = '100%',
  className,
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [googleMapsLoaded, setGoogleMapsLoaded] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // Verificar que estamos en el cliente
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Cargar Google Maps API
  useEffect(() => {
    if (!isClient) return;

    const loadGoogleMaps = async () => {
      try {
        // Verificar si Google Maps ya está cargado
        if (typeof window !== 'undefined' && window.google && window.google.maps) {
          setGoogleMapsLoaded(true);
          return;
        }

        // Verificar si la API key está configurada
        const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
        
        // Si no hay API key, usar modo de desarrollo con mapa simulado
        if (!apiKey || apiKey === 'tu_api_key_aqui' || apiKey === 'AIzaSyBvOkBwJcJcJcJcJcJcJcJcJcJcJcJcJcJcJcJc') {
          setGoogleMapsLoaded(true);
          setIsLoading(false);
          return;
        }

        // Cargar la API de Google Maps
        if (typeof document !== 'undefined') {
          const script = document.createElement('script');
          script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=geometry,places`;
          script.async = true;
          script.defer = true;
          
          script.onload = () => {
            setGoogleMapsLoaded(true);
          };
          
          script.onerror = (err) => {
            console.error('Error al cargar Google Maps:', err);
            setError('Error al cargar Google Maps. Verifica tu API key y conexión a internet.');
            setIsLoading(false);
          };

          document.head.appendChild(script);
        }
      } catch (err) {
        console.error('Error al inicializar Google Maps:', err);
        setError('Error al inicializar Google Maps');
        setIsLoading(false);
      }
    };

    loadGoogleMaps();
  }, [isClient]);

  // Inicializar el mapa
  useEffect(() => {
    if (!googleMapsLoaded || !mapRef.current) return;

    // Verificar si Google Maps está disponible
    if (typeof window === 'undefined' || !window.google || !window.google.maps) {
      // Modo de desarrollo: mostrar mapa simulado
      setIsLoading(false);
      return;
    }

    try {
      const mapInstance = new google.maps.Map(mapRef.current, {
        center,
        zoom,
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }]
          }
        ]
      });

      setMap(mapInstance);
      setIsLoading(false);

      // Agregar listener para clicks en el mapa
      if (onMapClick) {
        mapInstance.addListener('click', onMapClick);
      }
    } catch (err) {
      setError('Error al inicializar el mapa');
      setIsLoading(false);
    }
  }, [googleMapsLoaded, center, zoom, onMapClick]);

  // Actualizar marcadores
  useEffect(() => {
    if (!map) return;

    // Limpiar marcadores existentes
    const existingMarkers = document.querySelectorAll('.custom-marker');
    existingMarkers.forEach(marker => marker.remove());

    // Agregar nuevos marcadores
    markers.forEach((markerData) => {
      const marker = new google.maps.Marker({
        position: markerData.position,
        map,
        title: markerData.title,
        icon: getMarkerIcon(markerData.type),
        animation: google.maps.Animation.DROP,
      });

      // Agregar clase para identificación
      const markerElement = marker.getElement();
      if (markerElement) {
        markerElement.classList.add('custom-marker');
      }

      // Agregar info window si hay información
      if (markerData.info) {
        const infoWindow = new google.maps.InfoWindow({
          content: `
            <div style="padding: 10px;">
              <h3 style="margin: 0 0 5px 0; color: #2e7d32;">${markerData.title}</h3>
              <p style="margin: 0; color: #666;">${markerData.info}</p>
            </div>
          `,
        });

        marker.addListener('click', () => {
          infoWindow.open(map, marker);
          if (onMarkerClick) {
            onMarkerClick(markerData);
          }
        });
      } else if (onMarkerClick) {
        marker.addListener('click', () => onMarkerClick(markerData));
      }
    });
  }, [map, markers, onMarkerClick]);

  // Actualizar rutas
  useEffect(() => {
    if (!map) return;

    // Limpiar rutas existentes
    const existingRoutes = document.querySelectorAll('.custom-route');
    existingRoutes.forEach(route => route.remove());

    // Agregar nuevas rutas
    routes.forEach((routeData) => {
      const route = new google.maps.Polyline({
        path: routeData.path,
        geodesic: true,
        strokeColor: routeData.color,
        strokeOpacity: 1.0,
        strokeWeight: routeData.strokeWeight,
        map,
      });

      // Agregar clase para identificación
      const routeElement = route.getElement();
      if (routeElement) {
        routeElement.classList.add('custom-route');
      }
    });
  }, [map, routes]);

  // Función para obtener el icono del marcador según el tipo
  const getMarkerIcon = (type: string) => {
    const baseIcon = {
      path: google.maps.SymbolPath.CIRCLE,
      scale: 8,
      fillColor: '#2e7d32',
      fillOpacity: 1,
      strokeColor: '#ffffff',
      strokeWeight: 2,
    };

    switch (type) {
      case 'pickup':
        return {
          ...baseIcon,
          fillColor: '#4caf50',
        };
      case 'delivery':
        return {
          ...baseIcon,
          fillColor: '#ff9800',
        };
      case 'warehouse':
        return {
          ...baseIcon,
          fillColor: '#2196f3',
        };
      case 'depot':
        return {
          ...baseIcon,
          fillColor: '#9c27b0',
        };
      default:
        return baseIcon;
    }
  };

  if (error) {
    return (
      <Box
        sx={{
          height,
          width,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid #ddd',
          borderRadius: 1,
          p: 2,
        }}
      >
        <Alert severity="error" sx={{ width: '100%', maxWidth: 500 }}>
          <Typography variant="h6" gutterBottom>
            Error al cargar el mapa
          </Typography>
          <Typography variant="body2" paragraph>
            {error}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Para configurar Google Maps:
          </Typography>
          <Box component="ol" sx={{ pl: 2, mt: 1 }}>
            <li>Obtén una API key en Google Cloud Console</li>
            <li>Habilita Maps JavaScript API</li>
            <li>Agrega la key a tu archivo .env.local</li>
            <li>Reinicia el servidor de desarrollo</li>
          </Box>
        </Alert>
      </Box>
    );
  }

  if (isLoading) {
    return (
      <Box
        sx={{
          height,
          width,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid #ddd',
          borderRadius: 1,
          p: 3,
        }}
      >
        <CircularProgress sx={{ mb: 2 }} />
        <Typography variant="body2" color="text.secondary">
          Cargando mapa...
        </Typography>
      </Box>
    );
  }

  // Si no estamos en el cliente, mostrar loading
  if (!isClient) {
    return (
      <Box
        sx={{
          height,
          width,
          borderRadius: 1,
          overflow: 'hidden',
          border: '1px solid #ddd',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f5f5f5',
        }}
        className={className}
      >
        <CircularProgress />
      </Box>
    );
  }

  // Si no hay Google Maps, mostrar mapa simulado mejorado
  if (typeof window === 'undefined' || !window.google || !window.google.maps) {
    return (
      <SimulatedMap
        markers={markers}
        routes={mapRoutes}
        onMarkerClick={onMarkerClick}
        height={height}
        width={width}
        className={className}
      />
    );
  }

  return (
    <Box
      ref={mapRef}
      sx={{
        height,
        width,
        borderRadius: 1,
        overflow: 'hidden',
        border: '1px solid #ddd',
      }}
      className={className}
    />
  );
};

export default GoogleMap;
