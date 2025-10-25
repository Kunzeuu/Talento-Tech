'use client'

import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from '@mui/material';
import {
  Search as SearchIcon,
  Visibility as VisibilityIcon,
  QrCode as QrCodeIcon,
  Timeline as TimelineIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  Error as ErrorIcon,
  LocalShipping as ShippingIcon,
  Transform as TransformIcon,
  Recycling as RecyclingIcon,
  Store as StoreIcon,
} from '@mui/icons-material';

interface TraceabilityRecord {
  id: string;
  productId: string;
  productName: string;
  batchNumber: string;
  origin: string;
  currentLocation: string;
  status: 'processing' | 'shipped' | 'delivered' | 'error';
  createdAt: string;
  updatedAt: string;
  timeline: TraceabilityEvent[];
}

interface TraceabilityEvent {
  id: string;
  type: 'created' | 'processed' | 'shipped' | 'delivered' | 'error';
  description: string;
  location: string;
  timestamp: string;
  operator: string;
}

const mockTraceabilityData: TraceabilityRecord[] = [
  {
    id: '1',
    productId: 'PROD-001',
    productName: 'Compost Orgánico Premium',
    batchNumber: 'BATCH-2024-001',
    origin: 'Finca La Esperanza',
    currentLocation: 'Centro de Distribución Norte',
    status: 'shipped',
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
    timeline: [
      {
        id: '1',
        type: 'created',
        description: 'Residuo orgánico registrado',
        location: 'Finca La Esperanza',
        timestamp: '2024-01-15T08:00:00Z',
        operator: 'Juan Pérez'
      },
      {
        id: '2',
        type: 'processed',
        description: 'Iniciado proceso de compostaje',
        location: 'Planta de Transformación',
        timestamp: '2024-01-16T10:00:00Z',
        operator: 'María García'
      },
      {
        id: '3',
        type: 'processed',
        description: 'Compostaje completado',
        location: 'Planta de Transformación',
        timestamp: '2024-01-18T16:00:00Z',
        operator: 'Carlos López'
      },
      {
        id: '4',
        type: 'shipped',
        description: 'Enviado a centro de distribución',
        location: 'Centro de Distribución Norte',
        timestamp: '2024-01-20T14:30:00Z',
        operator: 'Ana Martínez'
      }
    ]
  },
  {
    id: '2',
    productId: 'PROD-002',
    productName: 'Fertilizante Líquido',
    batchNumber: 'BATCH-2024-002',
    origin: 'Finca El Progreso',
    currentLocation: 'Almacén Principal',
    status: 'processing',
    createdAt: '2024-01-18T09:00:00Z',
    updatedAt: '2024-01-19T11:00:00Z',
    timeline: [
      {
        id: '1',
        type: 'created',
        description: 'Residuo líquido registrado',
        location: 'Finca El Progreso',
        timestamp: '2024-01-18T09:00:00Z',
        operator: 'Pedro Rodríguez'
      },
      {
        id: '2',
        type: 'processed',
        description: 'Iniciado proceso de fermentación',
        location: 'Planta de Transformación',
        timestamp: '2024-01-19T11:00:00Z',
        operator: 'Laura Sánchez'
      }
    ]
  }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'processing':
      return <PendingIcon color="warning" />;
    case 'shipped':
      return <ShippingIcon color="info" />;
    case 'delivered':
      return <CheckCircleIcon color="success" />;
    case 'error':
      return <ErrorIcon color="error" />;
    default:
      return <PendingIcon />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'processing':
      return 'warning';
    case 'shipped':
      return 'info';
    case 'delivered':
      return 'success';
    case 'error':
      return 'error';
    default:
      return 'default';
  }
};

const getEventIcon = (type: string) => {
  switch (type) {
    case 'created':
      return <RecyclingIcon />;
    case 'processed':
      return <TransformIcon />;
    case 'shipped':
      return <ShippingIcon />;
    case 'delivered':
      return <StoreIcon />;
    case 'error':
      return <ErrorIcon />;
    default:
      return <TimelineIcon />;
  }
};

const Traceability: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<TraceabilityRecord | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [filteredData, setFilteredData] = useState<TraceabilityRecord[]>(mockTraceabilityData);

  useEffect(() => {
    const filtered = mockTraceabilityData.filter(record =>
      record.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.productId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.batchNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredData(filtered);
  }, [searchTerm]);

  const handleViewDetails = (record: TraceabilityRecord) => {
    setSelectedRecord(record);
    setOpenDialog(true);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('es-CO', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 'bold', color: 'primary.main' }}>
        Trazabilidad de Productos
      </Typography>

      {/* Barra de búsqueda */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            placeholder="Buscar por producto, ID o lote..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </CardContent>
      </Card>

      {/* Estadísticas rápidas */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    Total Productos
                  </Typography>
                  <Typography variant="h4">
                    {mockTraceabilityData.length}
                  </Typography>
                </Box>
                <TimelineIcon color="primary" sx={{ fontSize: 40 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    En Proceso
                  </Typography>
                  <Typography variant="h4" color="warning.main">
                    {mockTraceabilityData.filter(r => r.status === 'processing').length}
                  </Typography>
                </Box>
                <PendingIcon color="warning" sx={{ fontSize: 40 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    Enviados
                  </Typography>
                  <Typography variant="h4" color="info.main">
                    {mockTraceabilityData.filter(r => r.status === 'shipped').length}
                  </Typography>
                </Box>
                <ShippingIcon color="info" sx={{ fontSize: 40 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    Entregados
                  </Typography>
                  <Typography variant="h4" color="success.main">
                    {mockTraceabilityData.filter(r => r.status === 'delivered').length}
                  </Typography>
                </Box>
                <CheckCircleIcon color="success" sx={{ fontSize: 40 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabla de productos */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Registros de Trazabilidad
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Producto</TableCell>
                  <TableCell>Lote</TableCell>
                  <TableCell>Origen</TableCell>
                  <TableCell>Ubicación Actual</TableCell>
                  <TableCell>Estado</TableCell>
                  <TableCell>Última Actualización</TableCell>
                  <TableCell>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredData.map((record) => (
                  <TableRow key={record.id} hover>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {record.productName}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {record.productId}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {record.batchNumber}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {record.origin}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {record.currentLocation}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={getStatusIcon(record.status)}
                        label={record.status === 'processing' ? 'En Proceso' : 
                               record.status === 'shipped' ? 'Enviado' :
                               record.status === 'delivered' ? 'Entregado' : 'Error'}
                        color={getStatusColor(record.status) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {formatDate(record.updatedAt)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <IconButton
                        onClick={() => handleViewDetails(record)}
                        color="primary"
                        size="small"
                      >
                        <VisibilityIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Dialog de detalles */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <QrCodeIcon />
            <Box>
              <Typography variant="h6">
                {selectedRecord?.productName}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {selectedRecord?.productId} - {selectedRecord?.batchNumber}
              </Typography>
            </Box>
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedRecord && (
            <Box>
              <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Origen
                  </Typography>
                  <Typography variant="body1">
                    {selectedRecord.origin}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Ubicación Actual
                  </Typography>
                  <Typography variant="body1">
                    {selectedRecord.currentLocation}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Estado
                  </Typography>
                  <Chip
                    icon={getStatusIcon(selectedRecord.status)}
                    label={selectedRecord.status === 'processing' ? 'En Proceso' : 
                           selectedRecord.status === 'shipped' ? 'Enviado' :
                           selectedRecord.status === 'delivered' ? 'Entregado' : 'Error'}
                    color={getStatusColor(selectedRecord.status) as any}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Creado
                  </Typography>
                  <Typography variant="body1">
                    {formatDate(selectedRecord.createdAt)}
                  </Typography>
                </Grid>
              </Grid>

              <Typography variant="h6" gutterBottom>
                Historial de Trazabilidad
              </Typography>
              <Timeline>
                {selectedRecord.timeline.map((event, index) => (
                  <TimelineItem key={event.id}>
                    <TimelineOppositeContent
                      sx={{ m: 'auto 0' }}
                      align="right"
                      variant="body2"
                      color="text.secondary"
                    >
                      {formatDate(event.timestamp)}
                    </TimelineOppositeContent>
                    <TimelineSeparator>
                      <TimelineConnector />
                      <TimelineDot color="primary">
                        {getEventIcon(event.type)}
                      </TimelineDot>
                      <TimelineConnector />
                    </TimelineSeparator>
                    <TimelineContent sx={{ py: '12px', px: 2 }}>
                      <Typography variant="h6" component="span">
                        {event.description}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {event.location} - Operador: {event.operator}
                      </Typography>
                    </TimelineContent>
                  </TimelineItem>
                ))}
              </Timeline>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>
            Cerrar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Traceability;
