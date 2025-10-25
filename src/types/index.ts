// Tipos para el sistema de gestión de residuos agroindustriales de Agrovicamp

export interface WasteType {
  id: string;
  name: string;
  category: 'organico' | 'inorganico' | 'peligroso' | 'reciclable';
  description: string;
  color: string;
  icon: string;
}

export interface WasteRegistration {
  id: string;
  wasteTypeId: string;
  quantity: number; // en kg
  unit: 'kg' | 'ton';
  source: string; // origen del residuo
  location: {
    lat: number;
    lng: number;
    address: string;
    zone: string;
  };
  collectedBy: string; // ID del recolector
  collectedAt: Date;
  status: 'pendiente' | 'recolectado' | 'en_transito' | 'procesado';
  quality: 'excelente' | 'buena' | 'regular' | 'mala';
  notes?: string;
  images?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TransformationProcess {
  id: string;
  wasteRegistrationId: string;
  processType: 'compostaje' | 'biogas' | 'reciclaje' | 'incineracion' | 'otro';
  inputQuantity: number;
  outputQuantity: number;
  efficiency: number; // porcentaje
  startDate: Date;
  endDate?: Date;
  status: 'iniciado' | 'en_proceso' | 'completado' | 'fallido';
  temperature?: number; // para compostaje
  ph?: number;
  moisture?: number;
  operator: string;
  equipment: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SustainableProduct {
  id: string;
  name: string;
  type: 'compost' | 'biogas' | 'material_reciclado' | 'energia' | 'otro';
  quantity: number;
  unit: 'kg' | 'm3' | 'kwh' | 'unidad';
  quality: 'premium' | 'estandar' | 'basico';
  price: number; // en COP
  transformationProcessId: string;
  createdAt: Date;
  status: 'disponible' | 'vendido' | 'reservado';
}

export interface DistributionRoute {
  id: string;
  name: string;
  description: string;
  startLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  endLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  waypoints: Array<{
    lat: number;
    lng: number;
    address: string;
    wasteRegistrationId?: string;
  }>;
  totalDistance: number; // en km
  estimatedTime: number; // en minutos
  status: 'planificada' | 'en_progreso' | 'completada' | 'cancelada';
  assignedVehicle: string;
  assignedDriver: string;
  scheduledDate: Date;
  completedDate?: Date;
  actualDistance?: number;
  actualTime?: number;
  fuelConsumption?: number; // en litros
  co2Emission?: number; // en kg
  createdAt: Date;
  updatedAt: Date;
}

export interface TraceabilityRecord {
  id: string;
  wasteRegistrationId: string;
  transformationProcessId?: string;
  sustainableProductId?: string;
  distributionRouteId?: string;
  action: 'recoleccion' | 'transporte' | 'transformacion' | 'distribucion' | 'venta';
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  timestamp: Date;
  operator: string;
  notes?: string;
  metadata?: Record<string, any>;
}

export interface AnalyticsMetrics {
  period: 'dia' | 'semana' | 'mes' | 'año';
  startDate: Date;
  endDate: Date;
  totalWasteCollected: number;
  totalWasteProcessed: number;
  totalProductsProduced: number;
  efficiencyRate: number;
  co2Saved: number;
  revenue: number;
  costSavings: number;
  activeRoutes: number;
  completedRoutes: number;
  averageRouteTime: number;
  wasteByType: Record<string, number>;
  wasteByZone: Record<string, number>;
  topPerformingRoutes: Array<{
    routeId: string;
    name: string;
    efficiency: number;
  }>;
}

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
  metadata?: Record<string, any>;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'operador' | 'recolector' | 'supervisor';
  permissions: string[];
  isActive: boolean;
  createdAt: Date;
  lastLogin?: Date;
}

export interface Vehicle {
  id: string;
  plate: string;
  type: 'camion' | 'furgon' | 'motocicleta' | 'bicicleta';
  capacity: number; // en kg
  fuelType: 'gasolina' | 'diesel' | 'electrico' | 'hibrido';
  status: 'disponible' | 'en_uso' | 'mantenimiento' | 'fuera_servicio';
  currentLocation?: {
    lat: number;
    lng: number;
  };
  lastMaintenance?: Date;
  nextMaintenance?: Date;
  createdAt: Date;
}

export interface Equipment {
  id: string;
  name: string;
  type: 'trituradora' | 'compostera' | 'biodigestor' | 'separador' | 'otro';
  status: 'operativo' | 'mantenimiento' | 'fuera_servicio';
  capacity: number;
  efficiency: number;
  lastMaintenance?: Date;
  nextMaintenance?: Date;
  location: string;
  createdAt: Date;
}

// Tipos para formularios
export interface WasteRegistrationForm {
  wasteTypeId: string;
  quantity: number;
  unit: 'kg' | 'ton';
  source: string;
  location: {
    lat: number;
    lng: number;
    address: string;
    zone: string;
  };
  quality: 'excelente' | 'buena' | 'regular' | 'mala';
  notes?: string;
  images?: File[];
}

export interface TransformationProcessForm {
  wasteRegistrationId: string;
  processType: 'compostaje' | 'biogas' | 'reciclaje' | 'incineracion' | 'otro';
  inputQuantity: number;
  temperature?: number;
  ph?: number;
  moisture?: number;
  operator: string;
  equipment: string;
  notes?: string;
}

export interface RouteForm {
  name: string;
  description: string;
  startLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  endLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  waypoints: Array<{
    lat: number;
    lng: number;
    address: string;
  }>;
  assignedVehicle: string;
  assignedDriver: string;
  scheduledDate: Date;
  // Campos adicionales para optimización de rutas
  vehicleId: string;
  maxDistance: number;
  maxTime: number;
  startTime: string;
}

// Tipos para filtros y búsquedas
export interface WasteFilter {
  wasteType?: string;
  status?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
  location?: {
    lat: number;
    lng: number;
    radius: number; // en km
  };
  quality?: string;
}

export interface RouteFilter {
  status?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
  assignedDriver?: string;
  assignedVehicle?: string;
}

// Tipos para respuestas de API
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}