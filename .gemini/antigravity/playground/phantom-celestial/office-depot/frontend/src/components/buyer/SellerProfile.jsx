import React from 'react';
import { 
  Box, 
  Typography, 
  Card,
  CardContent,
  Grid,
  Avatar,
  Button,
  Divider,
  Rating,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import { 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Package, 
  UserPlus
} from 'lucide-react';
import MarketplaceFeed from './MarketplaceFeed';
import LocationMap from '../shared/LocationMap';

const SellerProfile = () => {
  return (
    <Box>
      {/* Seller Header Profile Card */}
      <Card sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)', mb: 4 }}>
        <CardContent sx={{ p: { xs: 3, md: 5 } }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={7} display="flex" alignItems="center" gap={3}>
              <Avatar sx={{ width: 100, height: 100, bgcolor: 'secondary.main', color: 'primary.dark', fontSize: 36, fontWeight: 'bold' }}>
                TH
              </Avatar>
              <Box>
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <Typography variant="h4" fontWeight={800} color="primary.main">
                    Tech Haven (S001)
                  </Typography>
                  <CheckCircle2 color="#4caf50" size={24} />
                </Box>
                <Typography variant="subtitle1" color="text.secondary" mb={2}>
                  Premium Refurbished & Used Laptops Setup
                </Typography>
                <Box display="flex" alignItems="center" gap={3} flexWrap="wrap">
                  <Box display="flex" alignItems="center" gap={0.5}>
                    <Rating value={4.9} precision={0.1} readOnly size="small" />
                    <Typography variant="body2" fontWeight={600}>4.9 (128 Reviews)</Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={0.5} color="text.secondary">
                    <MapPin size={16} />
                    <Typography variant="body2">Padmanabhanagar, Bangalore</Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={0.5} color="text.secondary">
                    <Calendar size={16} />
                    <Typography variant="body2">Joined Jan 2026</Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={0.5} color="text.secondary">
                    <Package size={16} />
                    <Typography variant="body2">42 Active Ads</Typography>
                  </Box>
                </Box>
                <Button 
                   variant="contained" 
                   color="primary" 
                   size="small"
                   startIcon={<UserPlus size={16} />}
                   sx={{ borderRadius: 2, fontWeight: 700, px: 3, mt: 3 }}
                 >
                   Follow Seller
                 </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
               <LocationMap isSellerView={false} />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Typography variant="h5" fontWeight={700} color="primary.main" mb={3}>
        Listings by Tech Haven
      </Typography>

      {/* Reusing existing Marketplace Feed purely as visual structural placeholder */}
      <MarketplaceFeed />

    </Box>
  );
};

export default SellerProfile;
