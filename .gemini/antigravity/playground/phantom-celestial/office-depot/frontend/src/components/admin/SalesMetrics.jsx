import React from 'react';
import { Card, CardContent, Grid, Typography, Box } from '@mui/material';
import { TrendingUp, DollarSign, ShoppingBag, AlertCircle } from 'lucide-react';

const StatCard = ({ title, value, subtitle, icon, color }) => (
  <Card sx={{ height: '100%', borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
    <CardContent sx={{ display: 'flex', alignItems: 'center', p: 3 }}>
      <Box sx={{ 
        bgcolor: `${color}15`, 
        color: color, 
        p: 2, 
        borderRadius: 2, 
        display: 'flex', 
        mr: 3 
      }}>
        {icon}
      </Box>
      <Box>
        <Typography variant="body2" color="text.secondary" fontWeight={500}>{title}</Typography>
        <Typography variant="h4" fontWeight={700} sx={{ my: 0.5 }}>{value}</Typography>
        <Typography variant="caption" color={subtitle.startsWith('+') ? 'success.main' : 'text.secondary'}>
          {subtitle}
        </Typography>
      </Box>
    </CardContent>
  </Card>
);

const SalesMetrics = () => {
  return (
    <Box>
      <Typography variant="h5" fontWeight={700} color="primary.main" mb={3}>
        Platform Overview
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Total Revenue" 
            value="₹4,25,000" 
            subtitle="+12% from last month" 
            icon={<DollarSign size={28} />} 
            color="#0a192f" 
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Active Listings" 
            value="248" 
            subtitle="24 new today" 
            icon={<ShoppingBag size={28} />} 
            color="#2196f3" 
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Total Sales" 
            value="142" 
            subtitle="+8% from last month" 
            icon={<TrendingUp size={28} />} 
            color="#64ffda" 
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="NLP Triage Alerts" 
            value="12" 
            subtitle="Require immediate attention" 
            icon={<AlertCircle size={28} />} 
            color="#ef5350" 
          />
        </Grid>
      </Grid>
      
      {/* A placeholder for a chart could be placed here later */}
      <Card sx={{ mt: 4, borderRadius: 3, p: 3, minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'rgba(0,0,0,0.01)' }}>
        <Typography color="text.secondary">Sales Trend Chart Placeholder (e.g., Recharts)</Typography>
      </Card>
    </Box>
  );
};

export default SalesMetrics;
