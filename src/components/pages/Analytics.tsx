'use client'

import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
} from 'recharts';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Park as EcoIcon,
  Recycling as RecyclingIcon,
  LocalShipping as ShippingIcon,
  Transform as TransformIcon,
  Assessment as AssessmentIcon,
  Timeline as TimelineIcon,
  PieChart as PieChartIcon,
  BarChart as BarChartIcon,
  ShowChart as LineChartIcon,
} from '@mui/icons-material';

interface AnalyticsData {
  wasteByType: Array<{
    type: string;
    amount: number;
    percentage: number;
    color: string;
  }>;
  monthlyTrends: Array<{
    month: string;
    wasteCollected: number;
    productsProduced: number;
    co2Saved: number;
    revenue: number;
  }>;
  efficiencyMetrics: {
    collectionRate: number;
    processingRate: number;
    distributionRate: number;
    overallEfficiency: number;
  };
  topProducers: Array<{
    name: string;
    wasteAmount: number;
    productsProduced: number;
    efficiency: number;
  }>;
  environmentalImpact: {
    co2Saved: number;
    waterSaved: number;
    energySaved: number;
    wasteDiverted: number;
  };
  costAnalysis: Array<{
    category: string;
    cost: number;
    percentage: number;
    trend: 'up' | 'down' | 'stable';
  }>;
}

const mockAnalyticsData: AnalyticsData = {
  wasteByType: [
    { type: 'Orgánicos', amount: 1250, percentage: 45, color: '#4caf50' },
    { type: 'Residuos de Cosecha', amount: 800, percentage: 29, color: '#8bc34a' },
    { type: 'Subproductos', amount: 500, percentage: 18, color: '#cddc39' },
    { type: 'Otros', amount: 250, percentage: 8, color: '#ffeb3b' },
  ],
  monthlyTrends: [
    { month: 'Ene', wasteCollected: 1200, productsProduced: 800, co2Saved: 150, revenue: 25000 },
    { month: 'Feb', wasteCollected: 1350, productsProduced: 920, co2Saved: 180, revenue: 28000 },
    { month: 'Mar', wasteCollected: 1100, productsProduced: 750, co2Saved: 140, revenue: 22000 },
    { month: 'Abr', wasteCollected: 1600, productsProduced: 1100, co2Saved: 200, revenue: 32000 },
    { month: 'May', wasteCollected: 1450, productsProduced: 980, co2Saved: 190, revenue: 29000 },
    { month: 'Jun', wasteCollected: 1700, productsProduced: 1200, co2Saved: 220, revenue: 35000 },
  ],
  efficiencyMetrics: {
    collectionRate: 85,
    processingRate: 78,
    distributionRate: 92,
    overallEfficiency: 85,
  },
  topProducers: [
    { name: 'Finca La Esperanza', wasteAmount: 450, productsProduced: 320, efficiency: 95 },
    { name: 'Finca El Progreso', wasteAmount: 380, productsProduced: 280, efficiency: 88 },
    { name: 'Finca San José', wasteAmount: 320, productsProduced: 240, efficiency: 82 },
    { name: 'Finca Los Pinos', wasteAmount: 280, productsProduced: 200, efficiency: 78 },
  ],
  environmentalImpact: {
    co2Saved: 1080,
    waterSaved: 2500,
    energySaved: 1800,
    wasteDiverted: 2800,
  },
  costAnalysis: [
    { category: 'Recolección', cost: 15000, percentage: 35, trend: 'down' },
    { category: 'Procesamiento', cost: 12000, percentage: 28, trend: 'stable' },
    { category: 'Distribución', cost: 8000, percentage: 19, trend: 'up' },
    { category: 'Administración', cost: 6000, percentage: 14, trend: 'stable' },
    { category: 'Mantenimiento', cost: 3000, percentage: 4, trend: 'down' },
  ],
};

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('wasteCollected');
  const [data, setData] = useState<AnalyticsData>(mockAnalyticsData);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (number: number) => {
    return new Intl.NumberFormat('es-CO').format(number);
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUpIcon color="success" />;
      case 'down':
        return <TrendingDownIcon color="error" />;
      default:
        return <TimelineIcon color="info" />;
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 'bold', color: 'primary.main' }}>
        Analíticas y Reportes
      </Typography>

      {/* Controles de filtro */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <InputLabel>Período</InputLabel>
                <Select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  label="Período"
                >
                  <MenuItem value="1month">Último mes</MenuItem>
                  <MenuItem value="3months">Últimos 3 meses</MenuItem>
                  <MenuItem value="6months">Últimos 6 meses</MenuItem>
                  <MenuItem value="1year">Último año</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <InputLabel>Métrica Principal</InputLabel>
                <Select
                  value={selectedMetric}
                  onChange={(e) => setSelectedMetric(e.target.value)}
                  label="Métrica Principal"
                >
                  <MenuItem value="wasteCollected">Residuos Recolectados</MenuItem>
                  <MenuItem value="productsProduced">Productos Producidos</MenuItem>
                  <MenuItem value="co2Saved">CO₂ Ahorrado</MenuItem>
                  <MenuItem value="revenue">Ingresos</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Métricas principales */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    Eficiencia General
                  </Typography>
                  <Typography variant="h4" color="primary.main">
                    {data.efficiencyMetrics.overallEfficiency}%
                  </Typography>
                </Box>
                <AssessmentIcon color="primary" sx={{ fontSize: 40 }} />
              </Box>
              <LinearProgress
                variant="determinate"
                value={data.efficiencyMetrics.overallEfficiency}
                sx={{ mt: 2 }}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    CO₂ Ahorrado (kg)
                  </Typography>
                  <Typography variant="h4" color="success.main">
                    {formatNumber(data.environmentalImpact.co2Saved)}
                  </Typography>
                </Box>
                <EcoIcon color="success" sx={{ fontSize: 40 }} />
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
                    Residuos Desviados (kg)
                  </Typography>
                  <Typography variant="h4" color="info.main">
                    {formatNumber(data.environmentalImpact.wasteDiverted)}
                  </Typography>
                </Box>
                <RecyclingIcon color="info" sx={{ fontSize: 40 }} />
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
                    Ingresos Totales
                  </Typography>
                  <Typography variant="h4" color="warning.main">
                    {formatCurrency(180000)}
                  </Typography>
                </Box>
                <TrendingUpIcon color="warning" sx={{ fontSize: 40 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Gráficos principales */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {/* Tendencia mensual */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Tendencia Mensual
              </Typography>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [
                      name === 'revenue' ? formatCurrency(Number(value)) : formatNumber(Number(value)),
                      name === 'wasteCollected' ? 'Residuos Recolectados' :
                      name === 'productsProduced' ? 'Productos Producidos' :
                      name === 'co2Saved' ? 'CO₂ Ahorrado' : 'Ingresos'
                    ]} />
                    <Line
                      type="monotone"
                      dataKey="wasteCollected"
                      stroke="#4caf50"
                      strokeWidth={2}
                      name="wasteCollected"
                    />
                    <Line
                      type="monotone"
                      dataKey="productsProduced"
                      stroke="#2196f3"
                      strokeWidth={2}
                      name="productsProduced"
                    />
                    <Line
                      type="monotone"
                      dataKey="co2Saved"
                      stroke="#ff9800"
                      strokeWidth={2}
                      name="co2Saved"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Distribución por tipo de residuo */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Residuos por Tipo
              </Typography>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data.wasteByType}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="amount"
                    >
                      {data.wasteByType.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [formatNumber(Number(value)), 'Cantidad (kg)']} />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
              <Box sx={{ mt: 2 }}>
                {data.wasteByType.map((item, index) => (
                  <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        backgroundColor: item.color,
                        borderRadius: '50%',
                        mr: 1,
                      }}
                    />
                    <Typography variant="body2" sx={{ flexGrow: 1 }}>
                      {item.type}
                    </Typography>
                    <Typography variant="body2" fontWeight="bold">
                      {item.percentage}%
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Análisis de costos y productores */}
      <Grid container spacing={3}>
        {/* Análisis de costos */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Análisis de Costos
              </Typography>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.costAnalysis} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="category" type="category" width={100} />
                    <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Costo']} />
                    <Bar dataKey="cost" fill="#2196f3" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
              <List dense>
                {data.costAnalysis.map((item, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      {getTrendIcon(item.trend)}
                    </ListItemIcon>
                    <ListItemText
                      primary={item.category}
                      secondary={`${formatCurrency(item.cost)} (${item.percentage}%)`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Top productores */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Top Productores
              </Typography>
              <List>
                {data.topProducers.map((producer, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemIcon>
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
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
                        primary={producer.name}
                        secondary={
                          <Box>
                            <Typography variant="body2" color="textSecondary">
                              {formatNumber(producer.wasteAmount)} kg recolectados
                            </Typography>
                            <Typography variant="body2" color="textSecondary">
                              {formatNumber(producer.productsProduced)} kg producidos
                            </Typography>
                            <Chip
                              label={`${producer.efficiency}% eficiencia`}
                              size="small"
                              color="primary"
                              sx={{ mt: 0.5 }}
                            />
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < data.topProducers.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Métricas de eficiencia */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Métricas de Eficiencia por Proceso
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Tasa de Recolección
                </Typography>
                <Typography variant="h4" color="primary.main">
                  {data.efficiencyMetrics.collectionRate}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={data.efficiencyMetrics.collectionRate}
                  sx={{ mt: 1 }}
                />
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Tasa de Procesamiento
                </Typography>
                <Typography variant="h4" color="info.main">
                  {data.efficiencyMetrics.processingRate}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={data.efficiencyMetrics.processingRate}
                  sx={{ mt: 1 }}
                />
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Tasa de Distribución
                </Typography>
                <Typography variant="h4" color="success.main">
                  {data.efficiencyMetrics.distributionRate}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={data.efficiencyMetrics.distributionRate}
                  sx={{ mt: 1 }}
                />
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Eficiencia General
                </Typography>
                <Typography variant="h4" color="warning.main">
                  {data.efficiencyMetrics.overallEfficiency}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={data.efficiencyMetrics.overallEfficiency}
                  sx={{ mt: 1 }}
                />
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Analytics;
