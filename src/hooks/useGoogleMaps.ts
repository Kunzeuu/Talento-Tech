'use client'

import { useState, useCallback } from 'react';

interface GeocodeResult {
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  placeId?: string;
}

interface DirectionsResult {
  routes: google.maps.DirectionsRoute[];
  status: google.maps.DirectionsStatus;
}

export const useGoogleMaps = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Geocodificar una dirección
  const geocodeAddress = useCallback(async (address: string): Promise<GeocodeResult | null> => {
    if (typeof window === 'undefined' || !window.google || !window.google.maps) {
      setError('Google Maps no está cargado');
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const geocoder = new window.google.maps.Geocoder();
      
      return new Promise((resolve) => {
        geocoder.geocode({ address }, (results, status) => {
          setIsLoading(false);
          
          if (status === 'OK' && results && results[0]) {
            const result = results[0];
            resolve({
              address: result.formatted_address,
              location: {
                lat: result.geometry.location.lat(),
                lng: result.geometry.location.lng(),
              },
              placeId: result.place_id,
            });
          } else {
            setError(`Error en geocodificación: ${status}`);
            resolve(null);
          }
        });
      });
    } catch (err) {
      setIsLoading(false);
      setError('Error al geocodificar la dirección');
      return null;
    }
  }, []);

  // Obtener direcciones entre dos puntos
  const getDirections = useCallback(async (
    origin: { lat: number; lng: number },
    destination: { lat: number; lng: number },
    waypoints?: Array<{ lat: number; lng: number }>
  ): Promise<DirectionsResult | null> => {
    if (!window.google || !window.google.maps) {
      setError('Google Maps no está cargado');
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const directionsService = new window.google.maps.DirectionsService();
      
      const request: google.maps.DirectionsRequest = {
        origin: new window.google.maps.LatLng(origin.lat, origin.lng),
        destination: new window.google.maps.LatLng(destination.lat, destination.lng),
        travelMode: window.google.maps.TravelMode.DRIVING,
        optimizeWaypoints: true,
      };

      if (waypoints && waypoints.length > 0) {
        request.waypoints = waypoints.map(wp => ({
          location: new window.google.maps.LatLng(wp.lat, wp.lng),
          stopover: true,
        }));
      }

      return new Promise((resolve) => {
        directionsService.route(request, (result, status) => {
          setIsLoading(false);
          
          if (status === 'OK' && result) {
            resolve({
              routes: result.routes,
              status,
            });
          } else {
            setError(`Error al obtener direcciones: ${status}`);
            resolve(null);
          }
        });
      });
    } catch (err) {
      setIsLoading(false);
      setError('Error al obtener direcciones');
      return null;
    }
  }, []);

  // Calcular distancia entre dos puntos
  const calculateDistance = useCallback((
    point1: { lat: number; lng: number },
    point2: { lat: number; lng: number }
  ): number => {
    if (!window.google || !window.google.maps) {
      return 0;
    }

    const distance = window.google.maps.geometry.spherical.computeDistanceBetween(
      new window.google.maps.LatLng(point1.lat, point1.lng),
      new window.google.maps.LatLng(point2.lat, point2.lng)
    );

    return distance; // Retorna distancia en metros
  }, []);

  // Buscar lugares cercanos
  const findNearbyPlaces = useCallback(async (
    location: { lat: number; lng: number },
    radius: number = 1000,
    type: string = 'establishment'
  ) => {
    if (!window.google || !window.google.maps) {
      setError('Google Maps no está cargado');
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const service = new window.google.maps.places.PlacesService(
        document.createElement('div')
      );

      return new Promise((resolve) => {
        service.nearbySearch(
          {
            location: new window.google.maps.LatLng(location.lat, location.lng),
            radius,
            type: type as any,
          },
          (results, status) => {
            setIsLoading(false);
            
            if (status === 'OK' && results) {
              resolve(results);
            } else {
              setError(`Error al buscar lugares: ${status}`);
              resolve(null);
            }
          }
        );
      });
    } catch (err) {
      setIsLoading(false);
      setError('Error al buscar lugares cercanos');
      return null;
    }
  }, []);

  return {
    geocodeAddress,
    getDirections,
    calculateDistance,
    findNearbyPlaces,
    isLoading,
    error,
  };
};
