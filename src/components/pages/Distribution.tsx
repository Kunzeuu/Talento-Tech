'use client'

import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Chip,
  LinearProgress,
  CircularProgress,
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
  Snackbar,
  Tabs,
  Tab,
  Badge,
  Tooltip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Avatar,
} from '@mui/material';
import {
  Add as AddIcon,
  LocalShipping as ShippingIcon,
  Route as RouteIcon,
  CheckCircle as CheckIcon,
  Schedule as ScheduleIcon,
  Warning as WarningIcon,
  Edit as EditIcon,
  Visibility as ViewIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Stop as StopIcon,
  LocationOn as LocationIcon,
  AccessTime as TimeIcon,
  LocalGasStation as FuelIcon,
  Park as EcoIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { DistributionRoute, RouteForm, SustainableProduct, Vehicle } from '@/types';

// Datos de ejemplo
const sampleProducts: SustainableProduct[] = [
  {
    id: '1',
    name: 'Compost Orgánico Premium',
    type: 'compost',
    quantity: 500,
    unit: 'kg',
    quality: 'premium',
    price: 2500, // COP por kg
    transformationProcessId: '1',
    createdAt: new Date('2024-01-15'),
    status: 'disponible',
  },
  {
    id: '2',
    name: 'Biogás Purificado',
    type: 'biogas',
    quantity: 200,
    unit: 'm3',
    quality: 'estandar',
    price: 15000, // COP por m3
    transformationProcessId: '2',
    createdAt: new Date('2024-01-16'),
    status: 'disponible',
  },
  {
    id: '3',
    name: 'Plástico Reciclado',
    type: 'material_reciclado',
    quantity: 100,
    unit: 'kg',
    quality: 'estandar',
    price: 8000, // COP por kg
    transformationProcessId: '3',
    createdAt: new Date('2024-01-17'),
    status: 'vendido',
  },
];

const sampleVehicles: Vehicle[] = [
  {
    id: '1',
    plate: 'ABC-123',
    type: 'camion',
    capacity: 5000,
    fuelType: 'diesel',
    status: 'disponible',
    currentLocation: { lat: 4.6097, lng: -74.0817 },
    lastMaintenance: new Date('2024-01-01'),
    nextMaintenance: new Date('2024-02-01'),
    createdAt: new Date('2023-12-01'),
  },
  {
    id: '2',
    plate: 'DEF-456',
    type: 'furgon',
    capacity: 2000,
    fuelType: 'gasolina',
    status: 'en_uso',
    currentLocation: { lat: 4.6100, lng: -74.0820 },
    lastMaintenance: new Date('2024-01-10'),
    nextMaintenance: new Date('2024-02-10'),
    createdAt: new Date('2023-12-15'),
  },
  {
    id: '3',
    plate: 'GHI-789',
    type: 'motocicleta',
    capacity: 50,
    fuelType: 'gasolina',
    status: 'mantenimiento',
    lastMaintenance: new Date('2024-01-20'),
    nextMaintenance: new Date('2024-01-25'),
    createdAt: new Date('2024-01-01'),
  },
];

const sampleRoutes: DistributionRoute[] = [
  {
    id: '1',
    name: 'Ruta Norte - Compost',
    description: 'Distribución de compost a clientes del norte de la ciudad',
    startLocation: { lat: 4.6097, lng: -74.0817, address: 'Planta Agrovicamp' },
    endLocation: { lat: 4.7000, lng: -74.1000, address: 'Vivero El Jardín' },
    waypoints: [
      { lat: 4.6500, lng: -74.0900, address: 'Finca La Esperanza', wasteRegistrationId: '1' },
      { lat: 4.6800, lng: -74.0950, address: 'Invernadero San Pedro' },
    ],
    totalDistance: 25.5,
    estimatedTime: 120,
    status: 'en_progreso',
    assignedVehicle: 'ABC-123',
    assignedDriver: 'Carlos López',
    scheduledDate: new Date('2024-01-20'),
    actualDistance: 12.3,
    actualTime: 45,
    fuelConsumption: 8.5,
    co2Emission: 22.1,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20'),
  },
  {
    id: '2',
    name: 'Ruta Sur - Biogás',
    description: 'Entrega de biogás a clientes industriales del sur',
    startLocation: { lat: 4.6097, lng: -74.0817, address: 'Planta Agrovicamp' },
    endLocation: { lat: 4.5000, lng: -74.1000, address: 'Industria Química Sur' },
    waypoints: [
      { lat: 4.5500, lng: -74.0900, address: 'Planta de Procesamiento' },
    ],
    totalDistance: 18.2,
    estimatedTime: 90,
    status: 'completada',
    assignedVehicle: 'DEF-456',
    assignedDriver: 'María García',
    scheduledDate: new Date('2024-01-19'),
    completedDate: new Date('2024-01-19'),
    actualDistance: 18.2,
    actualTime: 85,
    fuelConsumption: 6.2,
    co2Emission: 16.1,
    createdAt: new Date('2024-01-19'),
    updatedAt: new Date('2024-01-19'),
  },
];

const drivers = [
  { id: '1', name: 'Carlos López', license: 'C1-123456', status: 'disponible' },
  { id: '2', name: 'María García', license: 'C1-789012', status: 'en_ruta' },
  { id: '3', name: 'Juan Pérez', license: 'C1-345678', status: 'disponible' },
  { id: '4', name: 'Ana Martínez', license: 'C1-901234', status: 'descanso' },
];

const schema = yup.object({
  name: yup.string().required('El nombre de la ruta es obligatorio'),
  description: yup.string().required('La descripción es obligatoria'),
  startLocation: yup.object({
    lat: yup.number().required(),
    lng: yup.number().required(),
    address: yup.string().required('La dirección de inicio es obligatoria'),
  }),
  endLocation: yup.object({
    lat: yup.number().required(),
    lng: yup.number().required(),
    address: yup.string().required('La dirección de destino es obligatoria'),
  }),
  waypoints: yup.array().of(
    yup.object({
      lat: yup.number().required(),
      lng: yup.number().required(),
      address: yup.string().required(),
    })
  ).default([]),
  assignedVehicle: yup.string().required('Seleccione un vehículo'),
  assignedDriver: yup.string().required('Seleccione un conductor'),
  scheduledDate: yup.date().required('La fecha programada es obligatoria'),
  vehicleId: yup.string().required('Seleccione un vehículo'),
  maxDistance: yup.number().required('La distancia máxima es obligatoria'),
  maxTime: yup.number().required('El tiempo máximo es obligatorio'),
  startTime: yup.string().required('La hora de inicio es obligatoria'),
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
      id={`distribution-tabpanel-${index}`}
      aria-labelledby={`distribution-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const Distribution: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [open, setOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<RouteForm>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      description: '',
      startLocation: { lat: 4.6097, lng: -74.0817, address: 'Planta Agrovicamp' },
      endLocation: { lat: 4.6097, lng: -74.0817, address: '' },
      waypoints: [],
      assignedVehicle: '',
      assignedDriver: '',
      scheduledDate: new Date(),
      vehicleId: '',
      maxDistance: 100,
      maxTime: 480,
      startTime: '08:00',
    },
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const onSubmit = async (data: RouteForm) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSnackbar({
        open: true,
        message: 'Ruta de distribución creada exitosamente',
        severity: 'success',
      });
      reset();
      setOpen(false);
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Error al crear la ruta',
        severity: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planificada': return 'info';
      case 'en_progreso': return 'warning';
      case 'completada': return 'success';
      case 'cancelada': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'planificada': return <ScheduleIcon />;
      case 'en_progreso': return <PlayIcon />;
      case 'completada': return <CheckIcon />;
      case 'cancelada': return <StopIcon />;
      default: return <ScheduleIcon />;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getProgressPercentage = (route: DistributionRoute) => {
    if (route.status === 'completada') return 100;
    if (route.status === 'en_progreso' && route.actualDistance) {
      return Math.min((route.actualDistance / route.totalDistance) * 100, 100);
    }
    return 0;
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Distribución y Logística
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
          size="large"
        >
          Nueva Ruta
        </Button>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Rutas Activas" />
          <Tab label="Productos Disponibles" />
          <Tab label="Vehículos" />
          <Tab label="Conductores" />
          <Tab label="Métricas" />
        </Tabs>
      </Box>

      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          {sampleRoutes.map((route) => (
            <Grid item xs={12} md={6} key={route.id}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Typography variant="h6">
                      {route.name}
                    </Typography>
                    <Chip
                      icon={getStatusIcon(route.status)}
                      label={route.status.replace('_', ' ').toUpperCase()}
                      color={getStatusColor(route.status) as any}
                      size="small"
                    />
                  </Box>

                  <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                    {route.description}
                  </Typography>

                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" color="textSecondary">
                        Progreso
                      </Typography>
                      <Typography variant="body2">
                        {getProgressPercentage(route).toFixed(0)}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={getProgressPercentage(route)}
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                  </Box>

                  <Grid container spacing={2} sx={{ mb: 2 }}>
                    <Grid item xs={6}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LocationIcon color="action" fontSize="small" />
                        <Typography variant="body2">
                          {route.totalDistance} km
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <TimeIcon color="action" fontSize="small" />
                        <Typography variant="body2">
                          {route.estimatedTime} min
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="body2" color="textSecondary">
                      Conductor
                    </Typography>
                    <Typography variant="body2">
                      {route.assignedDriver}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="body2" color="textSecondary">
                      Vehículo
                    </Typography>
                    <Typography variant="body2">
                      {route.assignedVehicle}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="body2" color="textSecondary">
                      Programada
                    </Typography>
                    <Typography variant="body2">
                      {route.scheduledDate.toLocaleDateString('es-CO')}
                    </Typography>
                  </Box>

                  {route.co2Emission && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <EcoIcon color="success" fontSize="small" />
                      <Typography variant="body2" color="success.main">
                        CO₂: {route.co2Emission} kg
                      </Typography>
                    </Box>
                  )}

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      size="small"
                      startIcon={<ViewIcon />}
                      variant="outlined"
                    >
                      Ver Ruta
                    </Button>
                    <Button
                      size="small"
                      startIcon={<EditIcon />}
                      variant="outlined"
                    >
                      Editar
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <Grid container spacing={3}>
          {sampleProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6">
                      {product.name}
                    </Typography>
                    <Chip
                      label={product.status}
                      color={product.status === 'disponible' ? 'success' : 'default'}
                      size="small"
                    />
                  </Box>

                  <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                    {product.type.replace('_', ' ').toUpperCase()}
                  </Typography>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" color="textSecondary">
                      Cantidad
                    </Typography>
                    <Typography variant="body2">
                      {product.quantity} {product.unit}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" color="textSecondary">
                      Calidad
                    </Typography>
                    <Chip
                      label={product.quality}
                      color={product.quality === 'premium' ? 'success' : 'primary'}
                      size="small"
                    />
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="body2" color="textSecondary">
                      Precio
                    </Typography>
                    <Typography variant="h6" color="primary">
                      {formatCurrency(product.price)}/{product.unit}
                    </Typography>
                  </Box>

                  <Button
                    fullWidth
                    variant="contained"
                    disabled={product.status !== 'disponible'}
                    startIcon={<ShippingIcon />}
                  >
                    {product.status === 'disponible' ? 'Agregar a Ruta' : 'No Disponible'}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <Grid container spacing={3}>
          {sampleVehicles.map((vehicle) => (
            <Grid item xs={12} sm={6} md={4} key={vehicle.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6">
                      {vehicle.plate}
                    </Typography>
                    <Chip
                      label={vehicle.status}
                      color={vehicle.status === 'disponible' ? 'success' : 
                             vehicle.status === 'en_uso' ? 'warning' : 'error'}
                      size="small"
                    />
                  </Box>

                  <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                    {vehicle.type.toUpperCase()} - {vehicle.capacity} kg
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <FuelIcon color="action" fontSize="small" />
                    <Typography variant="body2">
                      {vehicle.fuelType.toUpperCase()}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" color="textSecondary">
                      Capacidad
                    </Typography>
                    <Typography variant="body2">
                      {vehicle.capacity} kg
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="body2" color="textSecondary">
                      Próximo Mantenimiento
                    </Typography>
                    <Typography variant="body2">
                      {vehicle.nextMaintenance?.toLocaleDateString('es-CO')}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button size="small" variant="outlined">
                      Ver Detalles
                    </Button>
                    <Button size="small" variant="outlined">
                      Mantenimiento
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <Grid container spacing={3}>
          {drivers.map((driver) => (
            <Grid item xs={12} sm={6} md={4} key={driver.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Avatar sx={{ bgcolor: 'primary.main' }}>
                      {driver.name.split(' ').map(n => n[0]).join('')}
                    </Avatar>
                    <Box>
                      <Typography variant="h6">
                        {driver.name}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {driver.license}
                      </Typography>
                    </Box>
                  </Box>

                  <Chip
                    label={driver.status}
                    color={driver.status === 'disponible' ? 'success' : 
                           driver.status === 'en_ruta' ? 'warning' : 'default'}
                    size="small"
                    sx={{ mb: 2 }}
                  />

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button size="small" variant="outlined">
                      Ver Perfil
                    </Button>
                    <Button size="small" variant="outlined">
                      Asignar Ruta
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={4}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Eficiencia de Distribución
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Rutas Completadas</Typography>
                      <Typography variant="body2">85%</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={85} sx={{ height: 8, borderRadius: 4 }} />
                  </Box>
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Puntualidad</Typography>
                      <Typography variant="body2">92%</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={92} sx={{ height: 8, borderRadius: 4 }} />
                  </Box>
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Eficiencia de Combustible</Typography>
                      <Typography variant="body2">78%</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={78} sx={{ height: 8, borderRadius: 4 }} />
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Impacto Ambiental
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" color="success.main" sx={{ mb: 1 }}>
                      245 kg
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      CO₂ Ahorrado este mes
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" color="primary.main" sx={{ mb: 1 }}>
                      1,250 km
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Distancia optimizada
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" color="warning.main" sx={{ mb: 1 }}>
                      45 L
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Combustible ahorrado
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Dialog para nueva ruta */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Typography variant="h6">Nueva Ruta de Distribución</Typography>
        </DialogTitle>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent>
            <Grid container spacing={3}>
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

              <Grid item xs={12}>
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Descripción"
                      multiline
                      rows={2}
                      error={!!errors.description}
                      helperText={errors.description?.message}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="startLocation.address"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Dirección de Inicio"
                      error={!!errors.startLocation?.address}
                      helperText={errors.startLocation?.address?.message}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="endLocation.address"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Dirección de Destino"
                      error={!!errors.endLocation?.address}
                      helperText={errors.endLocation?.address?.message}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="assignedVehicle"
                  control={control}
                  render={({ field }) => (
                    <FormControl fullWidth error={!!errors.assignedVehicle}>
                      <InputLabel>Vehículo</InputLabel>
                      <Select {...field} label="Vehículo">
                        {sampleVehicles
                          .filter(v => v.status === 'disponible')
                          .map((vehicle) => (
                            <MenuItem key={vehicle.id} value={vehicle.plate}>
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
                  name="assignedDriver"
                  control={control}
                  render={({ field }) => (
                    <FormControl fullWidth error={!!errors.assignedDriver}>
                      <InputLabel>Conductor</InputLabel>
                      <Select {...field} label="Conductor">
                        {drivers
                          .filter(d => d.status === 'disponible')
                          .map((driver) => (
                            <MenuItem key={driver.id} value={driver.name}>
                              {driver.name} - {driver.license}
                            </MenuItem>
                          ))}
                      </Select>
                    </FormControl>
                  )}
                />
              </Grid>

              <Grid item xs={12}>
                <Controller
                  name="scheduledDate"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      type="datetime-local"
                      label="Fecha y Hora Programada"
                      InputLabelProps={{ shrink: true }}
                      error={!!errors.scheduledDate}
                      helperText={errors.scheduledDate?.message}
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
              type="submit"
              variant="contained"
              disabled={isSubmitting}
              startIcon={isSubmitting ? <CircularProgress size={20} /> : <RouteIcon />}
            >
              {isSubmitting ? 'Creando...' : 'Crear Ruta'}
            </Button>
          </DialogActions>
        </form>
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

export default Distribution;
