import React from 'react';
import { 
  Box, 
  Typography, 
  Card,
  CardContent,
  Grid,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  TextField,
  Tab,
  Tabs
} from '@mui/material';
import { 
  Heart,
  Settings,
  Shield,
  CreditCard,
  Bell,
  MapPin,
  Clock
} from 'lucide-react';
import MarketplaceFeed from './MarketplaceFeed';

const CustomerProfile = () => {
  const [tabValue, setTabValue] = React.useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} color="primary.main" mb={4}>
        My Profile
      </Typography>

      <Grid container spacing={4}>
        {/* Left Column: Account Settings */}
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)', mb: 3 }}>
            <CardContent sx={{ p: 4, textAlign: 'center' }}>
              <Avatar sx={{ width: 100, height: 100, mx: 'auto', mb: 2, bgcolor: 'primary.main', fontSize: 36, fontWeight: 'bold' }}>
                R
              </Avatar>
              <Typography variant="h6" fontWeight={700}>Rahul Sharma</Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>rahul.s@example.com</Typography>
              <Button variant="outlined" fullWidth size="small" sx={{ borderRadius: 2 }}>
                Edit Profile
              </Button>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
            <List disablePadding>
              <ListItem button selected sx={{ borderLeft: '4px solid', borderColor: 'primary.main', bgcolor: 'rgba(10, 25, 47, 0.05)' }}>
                <ListItemIcon><Settings size={20} color="#0a192f" /></ListItemIcon>
                <ListItemText primary="Account Settings" primaryTypographyProps={{ fontWeight: 600 }} />
              </ListItem>
              <Divider />
              <ListItem button>
                <ListItemIcon><MapPin size={20} /></ListItemIcon>
                <ListItemText primary="Saved Addresses" />
              </ListItem>
              <Divider />
              <ListItem button>
                <ListItemIcon><CreditCard size={20} /></ListItemIcon>
                <ListItemText primary="Payment Methods" />
              </ListItem>
              <Divider />
              <ListItem button>
                <ListItemIcon><Bell size={20} /></ListItemIcon>
                <ListItemText primary="Notifications" />
              </ListItem>
              <Divider />
              <ListItem button>
                <ListItemIcon><Shield size={20} /></ListItemIcon>
                <ListItemText primary="Security" />
              </ListItem>
            </List>
          </Card>
        </Grid>

        {/* Right Column: Tab View (Wishlist / Recent Orders) */}
        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)', minHeight: '600px' }}>
             <Box sx={{ borderBottom: 1, borderColor: 'divider', px: 3, pt: 2 }}>
                <Tabs value={tabValue} onChange={handleTabChange} textColor="primary" indicatorColor="secondary">
                  <Tab icon={<Heart size={18} />} iconPosition="start" label="My Wishlist (4)" sx={{ fontWeight: 600, textTransform: 'none', fontSize: 16 }} />
                  <Tab icon={<Clock size={18} />} iconPosition="start" label="Recent Activity" sx={{ fontWeight: 600, textTransform: 'none', fontSize: 16 }} />
                </Tabs>
             </Box>
             
             <CardContent sx={{ p: 4 }}>
                {tabValue === 0 && (
                  <Box>
                    <Typography variant="h6" fontWeight={700} mb={3}>Saved Laptops</Typography>
                    {/* We reuse the MarketplaceFeed component to visualize the wishlist structurally */}
                    <Box sx={{ opacity: 0.9 }}>
                      <MarketplaceFeed />
                    </Box>
                  </Box>
                )}
                
                {tabValue === 1 && (
                  <Box textAlign="center" py={10}>
                    <Clock size={48} color="#9e9e9e" style={{ margin: '0 auto', marginBottom: 16 }} />
                    <Typography variant="h6" color="text.secondary">No recent transactions.</Typography>
                    <Typography variant="body2" color="text.secondary">Your buying history will appear here.</Typography>
                  </Box>
                )}
             </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CustomerProfile;
