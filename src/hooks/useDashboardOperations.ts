'use client'

import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { WasteRegistration, TransformationProcess, DistributionRoute, WasteRegistrationForm, TransformationProcessForm, RouteForm } from '@/types';

export interface SaveResult {
  success: boolean;
  error?: string;
  data?: any;
}

export const useDashboardOperations = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Función para guardar registro de residuos
  const saveWasteRegistration = useCallback(async (formData: WasteRegistrationForm): Promise<SaveResult> => {
    try {
      setIsLoading(true);
      setError(null);

      const wasteData = {
        waste_type_id: formData.wasteTypeId,
        quantity: formData.quantity,
        unit: formData.unit,
        source: formData.source,
        location: formData.location,
        quality: formData.quality,
        notes: formData.notes,
        status: 'pendiente',
        collected_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { data, error: insertError } = await supabase
        .from('waste_registrations')
        .insert([wasteData])
        .select()
        .single();

      if (insertError) {
        throw insertError;
      }

      return { success: true, data };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Función para guardar proceso de transformación
  const saveTransformationProcess = useCallback(async (formData: TransformationProcessForm): Promise<SaveResult> => {
    try {
      setIsLoading(true);
      setError(null);

      const transformData = {
        waste_registration_id: formData.wasteRegistrationId,
        process_type: formData.processType,
        input_quantity: formData.inputQuantity,
        output_quantity: formData.inputQuantity * 0.8, // Estimación del 80% de conversión
        efficiency: 80, // Estimación inicial
        start_date: new Date().toISOString(),
        status: 'iniciado',
        temperature: formData.temperature,
        ph: formData.ph,
        moisture: formData.moisture,
        operator: formData.operator,
        equipment: formData.equipment,
        notes: formData.notes,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { data, error: insertError } = await supabase
        .from('transformation_processes')
        .insert([transformData])
        .select()
        .single();

      if (insertError) {
        throw insertError;
      }

      return { success: true, data };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Función para guardar ruta de distribución
  const saveDistributionRoute = useCallback(async (formData: RouteForm): Promise<SaveResult> => {
    try {
      setIsLoading(true);
      setError(null);

      // Calcular distancia total (estimación simple)
      const calculateDistance = (start: any, end: any) => {
        const R = 6371; // Radio de la Tierra en km
        const dLat = (end.lat - start.lat) * Math.PI / 180;
        const dLon = (end.lng - start.lng) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.cos(start.lat * Math.PI / 180) * Math.cos(end.lat * Math.PI / 180) *
                Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
      };

      const totalDistance = calculateDistance(formData.startLocation, formData.endLocation);
      const estimatedTime = totalDistance * 2; // Estimación: 2 minutos por km

      const routeData = {
        name: formData.name,
        description: formData.description,
        start_location: formData.startLocation,
        end_location: formData.endLocation,
        waypoints: formData.waypoints,
        total_distance: totalDistance,
        estimated_time: estimatedTime,
        status: 'planificada',
        assigned_vehicle: formData.assignedVehicle,
        assigned_driver: formData.assignedDriver,
        scheduled_date: formData.scheduledDate.toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { data, error: insertError } = await supabase
        .from('distribution_routes')
        .insert([routeData])
        .select()
        .single();

      if (insertError) {
        throw insertError;
      }

      return { success: true, data };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Función para actualizar estado de una ruta
  const updateRouteStatus = useCallback(async (routeId: string, status: string, additionalData?: any): Promise<SaveResult> => {
    try {
      setIsLoading(true);
      setError(null);

      const updateData: any = {
        status,
        updated_at: new Date().toISOString()
      };

      // Agregar datos adicionales si se proporcionan
      if (additionalData) {
        Object.assign(updateData, additionalData);
      }

      const { data, error: updateError } = await supabase
        .from('collection_routes')
        .update(updateData)
        .eq('id', routeId)
        .select()
        .single();

      if (updateError) {
        throw updateError;
      }

      return { success: true, data };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Función para actualizar estado de un proceso de transformación
  const updateTransformationStatus = useCallback(async (processId: string, status: string, additionalData?: any): Promise<SaveResult> => {
    try {
      setIsLoading(true);
      setError(null);

      const updateData: any = {
        status,
        updated_at: new Date().toISOString()
      };

      // Agregar datos adicionales si se proporcionan
      if (additionalData) {
        Object.assign(updateData, additionalData);
      }

      // Si se completa el proceso, agregar fecha de finalización
      if (status === 'completado') {
        updateData.end_date = new Date().toISOString();
      }

      const { data, error: updateError } = await supabase
        .from('transformation_processes')
        .update(updateData)
        .eq('id', processId)
        .select()
        .single();

      if (updateError) {
        throw updateError;
      }

      return { success: true, data };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Función para actualizar estado de un registro de residuos
  const updateWasteRegistrationStatus = useCallback(async (registrationId: string, status: string, additionalData?: any): Promise<SaveResult> => {
    try {
      setIsLoading(true);
      setError(null);

      const updateData: any = {
        status,
        updated_at: new Date().toISOString()
      };

      // Agregar datos adicionales si se proporcionan
      if (additionalData) {
        Object.assign(updateData, additionalData);
      }

      const { data, error: updateError } = await supabase
        .from('waste_registrations')
        .update(updateData)
        .eq('id', registrationId)
        .select()
        .single();

      if (updateError) {
        throw updateError;
      }

      return { success: true, data };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Función para eliminar un registro
  const deleteRecord = useCallback(async (table: string, id: string): Promise<SaveResult> => {
    try {
      setIsLoading(true);
      setError(null);

      const { error: deleteError } = await supabase
        .from(table)
        .delete()
        .eq('id', id);

      if (deleteError) {
        throw deleteError;
      }

      return { success: true };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    isLoading,
    error,
    saveWasteRegistration,
    saveTransformationProcess,
    saveDistributionRoute,
    updateRouteStatus,
    updateTransformationStatus,
    updateWasteRegistrationStatus,
    deleteRecord
  };
};
