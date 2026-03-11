import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Button, 
  Divider,
  Chip
} from '@mui/material';
import { ShieldCheck, MonitorSmartphone, Settings, UserCircle, Store } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (path) => {
    navigate(path);
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      bgcolor: 'background.default',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background decoration */}
      <Box sx={{
        position: 'absolute',
        top: -100,
        right: -100,
        width: 400,
        height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(100,255,218,0.15) 0%, rgba(255,255,255,0) 70%)',
        zIndex: 0
      }} />
      <Box sx={{
        position: 'absolute',
        bottom: -50,
        left: -50,
        width: 300,
        height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(10,25,47,0.08) 0%, rgba(255,255,255,0) 70%)',
        zIndex: 0
      }} />

      {/* Main Content */}
      <Container maxWidth="md" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', py: 4, zIndex: 1 }}>
        
        <Box textAlign="center" mb={6}>
          <Box display="flex" alignItems="center" justifyContent="center" gap={1} mb={2}>
            <MonitorSmartphone size={40} color="#0a192f" />
            <Typography variant="h3" color="primary.main" fontWeight={800}>
              Office DEPOT
            </Typography>
          </Box>
          <Chip 
            icon={<ShieldCheck size={16} />} 
            label="Trusted IT Partner" 
            color="secondary" 
            sx={{ fontWeight: 'bold', mb: 2, color: 'primary.dark' }} 
          />
          <Typography variant="subtitle1" color="text.secondary" maxWidth="sm" mx="auto">
            Complete IT Solutions. Access your dashboard to manage inventory, discover the market price of your system, or find reliable repair solutions.
          </Typography>
        </Box>

        <Grid container spacing={4} justifyContent="center">
          
          {/* Admin Role */}
          <Grid item xs={12} sm={4}>
            <Card 
              sx={{ 
                height: '100%', 
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 12px 30px rgba(10, 25, 47, 0.15)' },
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column'
              }}
              onClick={() => handleRoleSelect('/admin')}
            >
              <CardContent sx={{ textAlign: 'center', flexGrow: 1, p: 4 }}>
                <Settings size={48} color="#0a192f" style={{ marginBottom: 16 }} />
                <Typography variant="h5" gutterBottom color="primary.main">Admin</Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                  Your Command Center. View platform analytics, NLP triage, and manage commissions.
                </Typography>
                <Button variant="outlined" color="primary" fullWidth sx={{ mt: 'auto' }}>
                  Login as Admin
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Seller Role */}
          <Grid item xs={12} sm={4}>
            <Card 
              sx={{ 
                height: '100%', 
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 12px 30px rgba(10, 25, 47, 0.15)' },
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column'
              }}
              onClick={() => handleRoleSelect('/seller')}
            >
              <CardContent sx={{ textAlign: 'center', flexGrow: 1, p: 4 }}>
                <Store size={48} color="#0a192f" style={{ marginBottom: 16 }} />
                <Typography variant="h5" gutterBottom color="primary.main">Seller</Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                  Vendor Tools. List your systems, use the AI Price Predictor, and manage sales.
                </Typography>
                <Button variant="contained" color="primary" fullWidth sx={{ mt: 'auto' }}>
                  Login as Seller
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Buyer Role */}
          <Grid item xs={12} sm={4}>
            <Card 
              sx={{ 
                height: '100%', 
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 12px 30px rgba(10, 25, 47, 0.15)' },
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column'
              }}
              onClick={() => handleRoleSelect('/buyer')}
            >
              <CardContent sx={{ textAlign: 'center', flexGrow: 1, p: 4 }}>
                <UserCircle size={48} color="#0a192f" style={{ marginBottom: 16 }} />
                <Typography variant="h5" gutterBottom color="primary.main">Buyer</Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                  Customer Experience. Discover highly-rated systems, get AI diagnostics and doorstep service.
                </Typography>
                <Button variant="outlined" color="primary" fullWidth sx={{ mt: 'auto' }}>
                  Start Exploring
                </Button>
              </CardContent>
            </Card>
          </Grid>

        </Grid>
      </Container>

      {/* Footer / Business Card Details */}
      <Box sx={{ bgcolor: 'primary.dark', color: 'primary.contrastText', py: 3, px: 2, textAlign: 'center', zIndex: 1 }}>
        <Container maxWidth="lg">
          <Typography variant="h6" gutterBottom color="secondary.main">
            Office DEPOT
          </Typography>
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />
          <Grid container spacing={2} justifyContent="center" alignItems="center">
            <Grid item xs={12} sm="auto">
              <Typography variant="body2">
                <strong>Address:</strong> #372, Padmanabhanagar, Bangalore
              </Typography>
            </Grid>
            <Grid item xs={12} sm="auto">
              <Box sx={{ display: { xs: 'none', sm: 'block' }, mx: 2 }}>•</Box>
            </Grid>
            <Grid item xs={12} sm="auto">
              <Typography variant="body2">
                <strong>Phone:</strong> 8088979706
              </Typography>
            </Grid>
          </Grid>
          <Typography variant="caption" sx={{ mt: 2, display: 'block', opacity: 0.7 }}>
            © {new Date().getFullYear()} Office DEPOT. All rights reserved. Integrating seamless technology for modern IT operations.
          </Typography>
        </Container>
      </Box>

    </Box>
  );
};

export default Login;
