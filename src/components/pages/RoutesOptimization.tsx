'use client'

import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Alert,
  Snackbar,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Slider,
  Switch,
  FormControlLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  LinearProgress,
  CircularProgress,
} from '@mui/material';
import {
  Route as RouteIcon,
  Map as MapIcon,
  Directions as DirectionsIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Stop as StopIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  LocalGasStation as FuelIcon,
  AccessTime as TimeIcon,
  Park as EcoIcon,
  TrendingUp as TrendingUpIcon,
  ExpandMore as ExpandMoreIcon,
  LocationOn as LocationIcon,
  LocalShipping as ShippingIcon,
  Timeline as TimelineIcon,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { DistributionRoute, RouteForm } from '@/types';

// Tipo específico para el formulario de optimización de rutas
interface RouteOptimizationForm {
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
  vehicleId: string;
  maxDistance: number;
  maxTime: number;
  startTime: string;
}
import GoogleMap from '@/components/GoogleMap';
import { useGoogleMaps } from '@/hooks/useGoogleMaps';
import ClientOnly from '@/components/ClientOnly';

// Datos de ejemplo para puntos de recolección
const collectionPoints = [
  {
    id: '1',
    name: 'Restaurante El Buen Sabor',
    address: 'Calle 123 #45-67, Centro',
    lat: 4.6097,
    lng: -74.0817,
    wasteType: 'orgánico',
    quantity: 150,
    priority: 'alta',
    timeWindow: { start: '08:00', end: '10:00' },
    status: 'pendiente',
  },
  {
    id: '2',
    name: 'Mercado Central',
    address: 'Carrera 7 #32-10, Centro',
    lat: 4.6100,
    lng: -74.0820,
    wasteType: 'orgánico',
    quantity: 300,
    priority: 'alta',
    timeWindow: { start: '06:00', end: '08:00' },
    status: 'pendiente',
  },
  {
    id: '3',
    name: 'Finca La Esperanza',
    address: 'Vía Norte Km 15',
    lat: 4.6500,
    lng: -74.0900,
    wasteType: 'orgánico',
    quantity: 500,
    priority: 'media',
    timeWindow: { start: '09:00', end: '12:00' },
    status: 'pendiente',
  },
  {
    id: '4',
    name: 'Invernadero San Pedro',
    address: 'Calle 80 #45-20, Norte',
    lat: 4.6800,
    lng: -74.0950,
    wasteType: 'orgánico',
    quantity: 200,
    priority: 'baja',
    timeWindow: { start: '10:00', end: '14:00' },
    status: 'pendiente',
  },
  {
    id: '5',
    name: 'Planta de Procesamiento',
    address: 'Zona Industrial Sur',
    lat: 4.5500,
    lng: -74.0900,
    wasteType: 'inorgánico',
    quantity: 400,
    priority: 'alta',
    timeWindow: { start: '07:00', end: '09:00' },
    status: 'pendiente',
  },
];

const vehicles = [
  {
    id: '1',
    plate: 'ABC-123',
    type: 'camion',
    capacity: 5000,
    fuelType: 'diesel',
    currentLocation: { lat: 4.6097, lng: -74.0817 },
    status: 'disponible',
  },
  {
    id: '2',
    plate: 'DEF-456',
    type: 'furgon',
    capacity: 2000,
    fuelType: 'gasolina',
    currentLocation: { lat: 4.6100, lng: -74.0820 },
    status: 'disponible',
  },
];

const optimizationCriteria = [
  { id: 'distance', label: 'Distancia Mínima', weight: 0.3 },
  { id: 'time', label: 'Tiempo Mínimo', weight: 0.25 },
  { id: 'fuel', label: 'Consumo de Combustible', weight: 0.2 },
  { id: 'priority', label: 'Prioridad de Puntos', weight: 0.15 },
  { id: 'capacity', label: 'Optimización de Capacidad', weight: 0.1 },
];

const schema = yup.object({
  name: yup.string().required('El nombre de la ruta es obligatorio'),
  description: yup.string().required('La descripción es obligatoria'),
  startLocation: yup.object({
    lat: yup.number().required(),
    lng: yup.number().required(),
    address: yup.string().required(),
  }),
  endLocation: yup.object({
    lat: yup.number().required(),
    lng: yup.number().required(),
    address: yup.string().required(),
  }),
  waypoints: yup.array().of(yup.object({
    lat: yup.number().required(),
    lng: yup.number().required(),
    address: yup.string().required(),
  })).required(),
  assignedVehicle: yup.string().required('Seleccione un vehículo'),
  assignedDriver: yup.string().required('Seleccione un conductor'),
  scheduledDate: yup.date().required('Seleccione una fecha'),
  vehicleId: yup.string().required('Seleccione un vehículo'),
  maxDistance: yup.number().positive().required(),
  maxTime: yup.number().positive().required(),
  startTime: yup.string().required(),
});

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`routes-tabpanel-${index}`}
      aria-labelledby={`routes-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const RoutesOptimization: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [open, setOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'info' });
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizedRoute, setOptimizedRoute] = useState<any>(null);
  const [selectedPoints, setSelectedPoints] = useState<string[]>([]);
  const [criteria, setCriteria] = useState(optimizationCriteria);
  const [mapCenter, setMapCenter] = useState({ lat: 4.6097, lng: -74.0817 }); // Bogotá por defecto
  const [mapMarkers, setMapMarkers] = useState<any[]>([]);
  const [mapRoutes, setMapRoutes] = useState<any[]>([]);
  const [showMap, setShowMap] = useState(true);

  const { geocodeAddress, getDirections, calculateDistance, isLoading: mapsLoading } = useGoogleMaps();

  // Actualizar marcadores cuando cambien los puntos seleccionados
  useEffect(() => {
    updateMapMarkers();
  }, [selectedPoints]);

  // Actualizar rutas cuando se optimice una ruta
  useEffect(() => {
    updateMapRoutes();
  }, [optimizedRoute]);

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<RouteOptimizationForm>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      description: '',
      startLocation: { lat: 0, lng: 0, address: '' },
      endLocation: { lat: 0, lng: 0, address: '' },
      waypoints: [],
      assignedVehicle: '',
      assignedDriver: '',
      scheduledDate: new Date(),
      vehicleId: '',
      maxDistance: 50,
      maxTime: 480, // 8 horas en minutos
      startTime: '08:00',
    },
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handlePointToggle = (pointId: string) => {
    setSelectedPoints(prev => 
      prev.includes(pointId) 
        ? prev.filter(id => id !== pointId)
        : [...prev, pointId]
    );
  };

  // Actualizar marcadores del mapa
  const updateMapMarkers = () => {
    const markers = collectionPoints.map(point => ({
      id: point.id,
      position: { lat: point.lat, lng: point.lng },
      title: point.name,
      type: selectedPoints.includes(point.id) ? 'pickup' : 'warehouse',
      info: `${point.address}\nTipo: ${point.wasteType}\nCantidad: ${point.quantity}kg\nPrioridad: ${point.priority}`,
    }));
    setMapMarkers(markers);
  };

  // Actualizar rutas del mapa
  const updateMapRoutes = () => {
    if (optimizedRoute && optimizedRoute.path) {
      const routes = [{
        id: 'optimized-route',
        path: optimizedRoute.path,
        color: '#2e7d32',
        strokeWeight: 4,
      }];
      setMapRoutes(routes);
    }
  };

  const handleCriteriaChange = (id: string, weight: number) => {
    setCriteria(prev => 
      prev.map(c => c.id === id ? { ...c, weight } : c)
    );
  };

  const optimizeRoute = async () => {
    setIsOptimizing(true);
    try {
      // Simular optimización de ruta
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const selectedCollectionPoints = collectionPoints.filter(p => selectedPoints.includes(p.id));
      const totalDistance = calculateTotalDistance(selectedCollectionPoints);
      const totalTime = calculateTotalTime(selectedCollectionPoints);
      const totalFuel = calculateFuelConsumption(totalDistance);
      const co2Emission = calculateCO2Emission(totalFuel);

      // Generar path para el mapa (ruta optimizada)
      const path = selectedCollectionPoints.map(point => ({
        lat: point.lat,
        lng: point.lng
      }));

      setOptimizedRoute({
        points: selectedCollectionPoints,
        path: path, // Agregar path para el mapa
        totalDistance,
        totalTime,
        totalFuel,
        co2Emission,
        efficiency: 85,
        savings: {
          distance: 15,
          time: 20,
          fuel: 25,
        }
      });

      setSnackbar({
        open: true,
        message: 'Ruta optimizada exitosamente',
        severity: 'success',
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Error al optimizar la ruta',
        severity: 'error',
      });
    } finally {
      setIsOptimizing(false);
    }
  };

  const calculateTotalDistance = (points: any[]) => {
    // Simulación de cálculo de distancia
    return points.length * 5.2 + Math.random() * 10;
  };

  const calculateTotalTime = (points: any[]) => {
    // Simulación de cálculo de tiempo
    return points.length * 45 + Math.random() * 60;
  };

  const calculateFuelConsumption = (distance: number) => {
    // Simulación de consumo de combustible (L/100km)
    return (distance * 12) / 100;
  };

  const calculateCO2Emission = (fuel: number) => {
    // Simulación de emisión de CO2 (kg CO2/L)
    return fuel * 2.68;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'alta': return 'error';
      case 'media': return 'warning';
      case 'baja': return 'success';
      default: return 'default';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pendiente': return 'info';
      case 'asignado': return 'warning';
      case 'completado': return 'success';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Optimización de Rutas
        </Typography>
        <Button
          variant="contained"
          startIcon={<RouteIcon />}
          onClick={() => setOpen(true)}
          size="large"
          disabled={selectedPoints.length === 0}
        >
          Optimizar Ruta
        </Button>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Puntos de Recolección" />
          <Tab label="Mapa de Rutas" />
          <Tab label="Rutas Optimizadas" />
          <Tab label="Configuración" />
        </Tabs>
      </Box>

      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Seleccionar Puntos de Recolección
                </Typography>
                <List>
                  {collectionPoints.map((point, index) => (
                    <React.Fragment key={point.id}>
                      <ListItem
                        sx={{
                          backgroundColor: selectedPoints.includes(point.id) ? 'action.hover' : 'transparent',
                          borderRadius: 1,
                          mb: 1,
                        }}
                      >
                        <ListItemIcon>
                          <LocationIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="subtitle1">
                                {point.name}
                              </Typography>
                              <Chip
                                label={point.priority}
                                color={getPriorityColor(point.priority) as any}
                                size="small"
                              />
                              <Chip
                                label={point.status}
                                color={getStatusColor(point.status) as any}
                                size="small"
                              />
                            </Box>
                          }
                          secondary={
                            <Box>
                              <Typography variant="body2" color="textSecondary">
                                {point.address}
                              </Typography>
                              <Typography variant="body2" color="textSecondary">
                                {point.quantity} kg - {point.wasteType} | 
                                Ventana: {point.timeWindow.start} - {point.timeWindow.end}
                              </Typography>
                            </Box>
                          }
                        />
                        <IconButton
                          onClick={() => handlePointToggle(point.id)}
                          color={selectedPoints.includes(point.id) ? 'primary' : 'default'}
                        >
                          {selectedPoints.includes(point.id) ? <CheckIcon /> : <AddIcon />}
                        </IconButton>
                      </ListItem>
                      {index < collectionPoints.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Resumen de Selección
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box>
                    <Typography variant="body2" color="textSecondary">
                      Puntos Seleccionados
                    </Typography>
                    <Typography variant="h4" color="primary">
                      {selectedPoints.length}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="textSecondary">
                      Cantidad Total
                    </Typography>
                    <Typography variant="h6">
                      {collectionPoints
                        .filter(p => selectedPoints.includes(p.id))
                        .reduce((sum, p) => sum + p.quantity, 0)} kg
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="textSecondary">
                      Prioridad Alta
                    </Typography>
                    <Typography variant="h6">
                      {collectionPoints
                        .filter(p => selectedPoints.includes(p.id) && p.priority === 'alta')
                        .length}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" gutterBottom>
                Mapa Interactivo de Rutas
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<MapIcon />}
                  onClick={() => setShowMap(!showMap)}
                >
                  {showMap ? 'Ocultar Mapa' : 'Mostrar Mapa'}
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<DirectionsIcon />}
                  onClick={() => {
                    if (selectedPoints.length >= 2) {
                      // Lógica para calcular direcciones
                      setSnackbar({
                        open: true,
                        message: 'Calculando direcciones...',
                        severity: 'success'
                      });
                    }
                  }}
                  disabled={selectedPoints.length < 2}
                >
                  Calcular Direcciones
                </Button>
              </Box>
            </Box>
            
            {showMap ? (
              <ClientOnly
                fallback={
                  <Box
                    sx={{
                      height: 500,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#f5f5f5',
                      borderRadius: 1,
                    }}
                  >
                    <CircularProgress />
                  </Box>
                }
              >
                <GoogleMap
                  center={mapCenter}
                  zoom={12}
                  markers={mapMarkers}
                  routes={mapRoutes}
                  height="500px"
                  width="100%"
                  onMarkerClick={(marker) => {
                    setSnackbar({
                      open: true,
                      message: `Marcador seleccionado: ${marker.title}`,
                      severity: 'info'
                    });
                  }}
                  onMapClick={(event) => {
                    // Mapa clickeado
                  }}
                />
              </ClientOnly>
            ) : (
              <Paper 
                sx={{ 
                  height: 500, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  backgroundColor: '#f5f5f5',
                }}
              >
                <Box sx={{ textAlign: 'center' }}>
                  <MapIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    Mapa Oculto
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Haz clic en "Mostrar Mapa" para ver la visualización interactiva
                  </Typography>
                </Box>
              </Paper>
            )}

            {/* Información de marcadores */}
            {mapMarkers.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Puntos en el Mapa ({mapMarkers.length})
                </Typography>
                <Grid container spacing={1}>
                  {mapMarkers.map((marker) => (
                    <Grid item key={marker.id}>
                      <Chip
                        label={marker.title}
                        size="small"
                        color={marker.type === 'pickup' ? 'primary' : 'default'}
                        icon={<LocationIcon />}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </CardContent>
        </Card>
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        {optimizedRoute ? (
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Ruta Optimizada
                  </Typography>
                  <List>
                    {optimizedRoute.points.map((point: any, index: number) => (
                      <ListItem key={point.id}>
                        <ListItemIcon>
                          <Box
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: '50%',
                              backgroundColor: 'primary.main',
                              color: 'white',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 'bold',
                            }}
                          >
                            {index + 1}
                          </Box>
                        </ListItemIcon>
                        <ListItemText
                          primary={point.name}
                          secondary={`${point.address} - ${point.quantity} kg`}
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Métricas de Optimización
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box>
                      <Typography variant="body2" color="textSecondary">
                        Distancia Total
                      </Typography>
                      <Typography variant="h6">
                        {optimizedRoute.totalDistance.toFixed(1)} km
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="textSecondary">
                        Tiempo Estimado
                      </Typography>
                      <Typography variant="h6">
                        {Math.floor(optimizedRoute.totalTime / 60)}h {optimizedRoute.totalTime % 60}m
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="textSecondary">
                        Consumo de Combustible
                      </Typography>
                      <Typography variant="h6">
                        {optimizedRoute.totalFuel.toFixed(1)} L
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="textSecondary">
                        Emisión CO₂
                      </Typography>
                      <Typography variant="h6" color="success.main">
                        {optimizedRoute.co2Emission.toFixed(1)} kg
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="textSecondary">
                        Eficiencia
                      </Typography>
                      <Typography variant="h6" color="primary">
                        {optimizedRoute.efficiency}%
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>

              <Card sx={{ mt: 2 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Ahorros Generados
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Distancia</Typography>
                      <Typography variant="body2" color="success.main">
                        -{optimizedRoute.savings.distance}%
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Tiempo</Typography>
                      <Typography variant="body2" color="success.main">
                        -{optimizedRoute.savings.time}%
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Combustible</Typography>
                      <Typography variant="body2" color="success.main">
                        -{optimizedRoute.savings.fuel}%
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        ) : (
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 8 }}>
              <RouteIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No hay rutas optimizadas
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Selecciona puntos de recolección y optimiza una ruta para ver los resultados aquí
              </Typography>
            </CardContent>
          </Card>
        )}
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Criterios de Optimización
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {criteria.map((criterion) => (
                    <Box key={criterion.id}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2">{criterion.label}</Typography>
                        <Typography variant="body2">{Math.round(criterion.weight * 100)}%</Typography>
                      </Box>
                      <Slider
                        value={criterion.weight}
                        onChange={(_, value) => handleCriteriaChange(criterion.id, value as number)}
                        min={0}
                        max={1}
                        step={0.05}
                        valueLabelDisplay="auto"
                        valueLabelFormat={(value) => `${Math.round(value * 100)}%`}
                      />
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Configuración de Vehículos
                </Typography>
                <List>
                  {vehicles.map((vehicle) => (
                    <ListItem key={vehicle.id}>
                      <ListItemIcon>
                        <ShippingIcon color="primary" />
                      </ListItemIcon>
                      <ListItemText
                        primary={`${vehicle.plate} - ${vehicle.type.toUpperCase()}`}
                        secondary={`Capacidad: ${vehicle.capacity} kg | ${vehicle.fuelType}`}
                      />
                      <Chip
                        label={vehicle.status}
                        color={vehicle.status === 'disponible' ? 'success' : 'warning'}
                        size="small"
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Dialog para optimización */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h6">Optimizar Ruta</Typography>
        </DialogTitle>
        
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Nombre de la Ruta"
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Controller
                name="vehicleId"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.vehicleId}>
                    <InputLabel>Vehículo</InputLabel>
                    <Select {...field} label="Vehículo">
                      {vehicles
                        .filter(v => v.status === 'disponible')
                        .map((vehicle) => (
                          <MenuItem key={vehicle.id} value={vehicle.id}>
                            {vehicle.plate} - {vehicle.type} ({vehicle.capacity} kg)
                          </MenuItem>
                        ))}
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Controller
                name="startTime"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type="time"
                    label="Hora de Inicio"
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.startTime}
                    helperText={errors.startTime?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Controller
                name="maxDistance"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type="number"
                    label="Distancia Máxima (km)"
                    error={!!errors.maxDistance}
                    helperText={errors.maxDistance?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Controller
                name="maxTime"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type="number"
                    label="Tiempo Máximo (min)"
                    error={!!errors.maxTime}
                    helperText={errors.maxTime?.message}
                  />
                )}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpen(false)}>
            Cancelar
          </Button>
          <Button
            onClick={optimizeRoute}
            variant="contained"
            disabled={isOptimizing || selectedPoints.length === 0}
            startIcon={isOptimizing ? <CircularProgress size={20} /> : <RouteIcon />}
          >
            {isOptimizing ? 'Optimizando...' : 'Optimizar Ruta'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default RoutesOptimization;
