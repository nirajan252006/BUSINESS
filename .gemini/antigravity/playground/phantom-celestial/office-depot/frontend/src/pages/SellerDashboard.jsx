import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container,
  Typography, 
  Card,
  CardContent,
  Grid,
  TextField,
  MenuItem,
  Button,
  AppBar,
  Toolbar,
  IconButton,
  Avatar,
  Divider,
  Alert,
  Snackbar,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Badge
} from '@mui/material';
import { 
  Store, 
  LogOut,
  Laptop,
  Image as ImageIcon,
  Send,
  LayoutDashboard,
  BrainCircuit,
  TrendingUp,
  Package,
  MapPin,
  Menu as MenuIcon,
  MessageSquare
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LocationMap from '../components/shared/LocationMap';
import SellerMessagingInterface from '../components/seller/SellerMessagingInterface';

// Dropdown Definitions
const brands = ['Dell', 'HP', 'Apple', 'Lenovo', 'Asus', 'Acer'];
const operatingSystems = ['Windows 11', 'Windows 10', 'macOS', 'Ubuntu', 'ChromeOS', 'DOS/None'];
const generations = ['13th Gen (Intel)', '12th Gen (Intel)', '11th Gen (Intel)', 'Ryzen 7xxx', 'Ryzen 6xxx', 'M3 (Apple)', 'M2 (Apple)', 'M1 (Apple)', 'Older/Other'];
const ramOpts = ['4GB', '8GB', '16GB', '32GB', '64GB'];
const storageOpts = ['128GB SSD', '256GB SSD', '512GB SSD', '1TB SSD', '2TB SSD', '1TB HDD', 'Other'];
const conditions = ['Like New', 'Excellent', 'Good', 'Fair', 'Poor - Needs Repair'];
const usageStatusList = ['New (Sealed)', 'Used'];

const drawerWidth = 260;

const StatWidget = ({ title, value, icon, color }) => (
  <Card sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)', height: '100%' }}>
    <CardContent sx={{ display: 'flex', alignItems: 'center', p: 3 }}>
      <Box sx={{ bgcolor: `${color}15`, color: color, p: 1.5, borderRadius: 2, mr: 2 }}>
        {icon}
      </Box>
      <Box>
        <Typography variant="body2" color="text.secondary" fontWeight={500}>{title}</Typography>
        <Typography variant="h5" fontWeight={700}>{value}</Typography>
      </Box>
    </CardContent>
  </Card>
);

const SellerDashboard = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('post-ad');
  const [showSuccess, setShowSuccess] = useState(false);
  const [predictedPrice, setPredictedPrice] = useState(null);

  const [formData, setFormData] = useState({
    title: '', price: '', brand: '', os: '', generation: '',
    ram: '', storage: '', condition: '', usageStatus: '', photoUrl: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Mock AI Price Prediction based on dropdown changes
  useEffect(() => {
    if (formData.brand && formData.ram && formData.generation) {
      // Very basic pseudo-logic for UI realism
      let base = 25000;
      if (formData.brand === 'Apple') base += 20000;
      if (formData.ram.includes('16')) base += 5000;
      if (formData.generation.includes('13th') || formData.generation.includes('M3')) base += 15000;
      if (formData.condition === 'Like New') base += 5000;
      setPredictedPrice(`₹${base.toLocaleString('en-IN')}`);
    } else {
      setPredictedPrice(null);
    }
  }, [formData.brand, formData.ram, formData.generation, formData.condition]);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const handleLogout = () => navigate('/login');

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      setFormData({
        title: '', price: '', brand: '', os: '', generation: '',
        ram: '', storage: '', condition: '', usageStatus: '', photoUrl: ''
      });
      setPredictedPrice(null);
    }, 2000);
  };

  const drawer = (
    <Box sx={{ bgcolor: 'primary.dark', height: '100%', color: 'white', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Store size={24} color="#64ffda" />
        <Typography variant="h6" color="secondary.main" fontWeight="bold">Seller Portal</Typography>
      </Box>
      <List sx={{ flexGrow: 1, px: 2 }}>
        {[
          { text: 'Dashboard', icon: <LayoutDashboard size={20} />, id: 'dashboard' },
          { text: 'Messages', icon: <Badge badgeContent={1} color="error"><MessageSquare size={20} /></Badge>, id: 'messages' },
          { text: 'Post Laptop Ad', icon: <Laptop size={20} />, id: 'post-ad' },
          { text: 'My Inventory', icon: <Package size={20} />, id: 'inventory' },
        ].map((item) => (
          <ListItem key={item.id} disablePadding sx={{ mb: 1 }}>
            <ListItemButton 
              selected={activeTab === item.id}
              onClick={() => { setActiveTab(item.id); setMobileOpen(false); }}
              sx={{ 
                borderRadius: 2,
                '&.Mui-selected': { bgcolor: 'rgba(100, 255, 218, 0.1)', color: 'secondary.main' },
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)' }
              }}
            >
              <ListItemIcon sx={{ color: activeTab === item.id ? 'secondary.main' : 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: 14, fontWeight: activeTab === item.id ? 600 : 400 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ p: 2 }}>
        <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: '#ef5350', '&:hover': { bgcolor: 'rgba(239, 83, 80, 0.1)' } }}>
          <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}><LogOut size={20} /></ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="fixed" sx={{ width: { sm: `calc(100% - ${drawerWidth}px)` }, ml: { sm: `${drawerWidth}px` }, bgcolor: 'background.paper', color: 'text.primary', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <Toolbar>
          <IconButton color="inherit" onClick={handleDrawerToggle} sx={{ mr: 2, display: { sm: 'none' } }}><MenuIcon /></IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            {activeTab === 'post-ad' ? 'Post Laptop Ad' : 
             activeTab === 'dashboard' ? 'Overview' : 
             activeTab === 'messages' ? 'Buyer Inquiries' : 'My Inventory'}
          </Typography>
          <Box display="flex" alignItems="center" gap={2}>
            <Typography variant="body2" fontWeight={600} color="primary.main" sx={{ display: { xs: 'none', sm: 'block' } }}>Tech Haven (S001)</Typography>
            <Avatar sx={{ bgcolor: 'secondary.main', color: 'primary.dark', width: 36, height: 36, fontWeight: 'bold' }}>TH</Avatar>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer variant="temporary" open={mobileOpen} onClose={handleDrawerToggle} ModalProps={{ keepMounted: true }} sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth } }}>{drawer}</Drawer>
        <Drawer variant="permanent" sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: 'none' } }} open>{drawer}</Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, pt: { xs: 10, md: 12 } }}>
        
        {activeTab === 'dashboard' && (
          <Box>
             <Typography variant="h5" fontWeight={700} color="primary.main" mb={3}>Welcome back, Tech Haven!</Typography>
             <Grid container spacing={3} mb={4}>
                <Grid item xs={12} sm={4}><StatWidget title="Active Ads" value="42" icon={<Laptop size={24} />} color="#2196f3" /></Grid>
                <Grid item xs={12} sm={4}><StatWidget title="Total Sales" value="₹12.4L" icon={<TrendingUp size={24} />} color="#4caf50" /></Grid>
                <Grid item xs={12} sm={4}><StatWidget title="Pending Approvals" value="3" icon={<Package size={24} />} color="#ff9800" /></Grid>
             </Grid>
             
             <Grid container spacing={4}>
                {/* Sales Chart Placeholder */}
                <Grid item xs={12} md={8}>
                   <Card sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)', height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Typography color="text.secondary">Sales Analytics Chart Component</Typography>
                   </Card>
                </Grid>
                
                {/* Location Map Pinning Section */}
                <Grid item xs={12} md={4}>
                   <Card sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)', height: 400, display: 'flex', flexDirection: 'column' }}>
                      <Box p={3} borderBottom="1px solid rgba(0,0,0,0.05)">
                        <Typography variant="h6" fontWeight={700} display="flex" alignItems="center" gap={1}>
                           <MapPin size={20} color="#0a192f" /> Store Location
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                           Customers use this to find your store.
                        </Typography>
                      </Box>
                      <Box flexGrow={1} p={2}>
                         <LocationMap isSellerView={true} />
                      </Box>
                      <Box p={2} pt={0}>
                         <Button variant="outlined" fullWidth size="small" sx={{ borderRadius: 2 }}>Update Pin Location</Button>
                      </Box>
                   </Card>
                </Grid>
             </Grid>
          </Box>
        )}

        {activeTab === 'messages' && (
           <Box sx={{ maxWidth: 1200, margin: '0 auto' }}>
              <SellerMessagingInterface />
           </Box>
        )}

        {activeTab === 'post-ad' && (
          <Grid container spacing={4}>
            {/* Form Section */}
            <Grid item xs={12} lg={8}>
              <Card sx={{ borderRadius: 3, boxShadow: '0 8px 24px rgba(10, 25, 47, 0.05)' }}>
                <form onSubmit={handleSubmit}>
                  <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
                    <Typography variant="h6" fontWeight={700} color="primary.main" mb={3}>Laptop Specifications</Typography>
                    
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={8}>
                        <TextField fullWidth required label="Listing Title (e.g. Dell XPS 13)" name="title" value={formData.title} onChange={handleChange} />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField fullWidth required label="Asking Price (₹)" type="number" name="price" value={formData.price} onChange={handleChange} />
                      </Grid>
                      
                      <Grid item xs={12} sm={6}>
                        <TextField fullWidth select required label="Brand" name="brand" value={formData.brand} onChange={handleChange}>
                          {brands.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField fullWidth select required label="Operating System" name="os" value={formData.os} onChange={handleChange}>
                          {operatingSystems.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                        </TextField>
                      </Grid>
                      
                      <Grid item xs={12} sm={4}>
                        <TextField fullWidth select required label="Processor Gen" name="generation" value={formData.generation} onChange={handleChange}>
                          {generations.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField fullWidth select required label="RAM" name="ram" value={formData.ram} onChange={handleChange}>
                          {ramOpts.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField fullWidth select required label="Storage" name="storage" value={formData.storage} onChange={handleChange}>
                          {storageOpts.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                        </TextField>
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <TextField fullWidth select required label="Usage Status" name="usageStatus" value={formData.usageStatus} onChange={handleChange}>
                          {usageStatusList.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField fullWidth select required label="Physical Condition" name="condition" value={formData.condition} onChange={handleChange}>
                          {conditions.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                        </TextField>
                      </Grid>

                      <Grid item xs={12}>
                        <TextField fullWidth label="Photo URL (Mock Image Upload)" name="photoUrl" value={formData.photoUrl} onChange={handleChange} placeholder="https://example.com/laptop.jpg" InputProps={{ startAdornment: <ImageIcon size={20} color="#9e9e9e" style={{ marginRight: 8 }} /> }} />
                      </Grid>
                    </Grid>

                    <Box mt={4} display="flex" justifyContent="flex-end">
                      <Button type="submit" variant="contained" color="primary" size="large" disableElevation startIcon={<Send size={18} />} sx={{ px: 4, py: 1.5, fontWeight: 700, borderRadius: 2 }}>
                        Post for Approval
                      </Button>
                    </Box>
                  </CardContent>
                </form>
              </Card>
            </Grid>

            {/* AI Widget Section */}
            <Grid item xs={12} lg={4}>
              <Card sx={{ borderRadius: 3, boxShadow: '0 8px 24px rgba(10, 25, 47, 0.05)', bgcolor: 'primary.dark', color: 'white', position: 'sticky', top: 100 }}>
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Box sx={{ bgcolor: 'rgba(100, 255, 218, 0.1)', width: 64, height: 64, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3 }}>
                    <BrainCircuit size={32} color="#64ffda" />
                  </Box>
                  <Typography variant="h6" fontWeight={700} gutterBottom>AI Price Estimator</Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.7)" mb={4}>
                    Select Brand, RAM, and Processor to get an instant 'Fair Market Price' suggestion for Bangalore.
                  </Typography>
                  
                  {predictedPrice ? (
                    <Box sx={{ bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2, p: 3, border: '1px solid rgba(100, 255, 218, 0.3)' }}>
                      <Typography variant="subtitle2" color="secondary.main" textTransform="uppercase" letterSpacing={1} mb={1}>Estimated Value</Typography>
                      <Typography variant="h3" fontWeight={800} color="white">{predictedPrice}</Typography>
                    </Box>
                  ) : (
                    <Box sx={{ border: '1px dashed rgba(255,255,255,0.2)', borderRadius: 2, p: 3 }}>
                      <Typography variant="body2" color="rgba(255,255,255,0.5)">Waiting for specs...</Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}

      </Box>

      <Snackbar open={showSuccess} autoHideDuration={4000} onClose={() => setShowSuccess(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" variant="filled" sx={{ width: '100%', fontWeight: 600 }}>
          Laptop Ad submitted! Waiting for Admin approval.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default SellerDashboard;
