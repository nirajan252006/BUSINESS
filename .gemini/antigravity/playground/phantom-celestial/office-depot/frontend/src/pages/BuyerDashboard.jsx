import React, { useState } from 'react';
import { 
  Box, 
  Container,
  Typography, 
  AppBar,
  Toolbar,
  IconButton,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Badge,
  InputBase,
  Paper,
  Divider,
  Grid
} from '@mui/material';
import { 
  Store, 
  LogOut,
  ShoppingBag,
  MessageSquare,
  Search,
  Filter,
  Heart,
  User,
  Menu as MenuIcon
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BuyerFilters from '../components/buyer/BuyerFilters';
import MarketplaceFeed from '../components/buyer/MarketplaceFeed';
import MessagingInterface from '../components/buyer/MessagingInterface';
import SellerProfile from '../components/buyer/SellerProfile';
import CustomerProfile from '../components/buyer/CustomerProfile';
import AIChatbot from '../components/buyer/AIChatbot';

const drawerWidth = 260;

const BuyerDashboard = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('marketplace');

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleLogout = () => navigate('/login');

  const drawer = (
    <Box sx={{ bgcolor: 'background.paper', height: '100%', color: 'text.primary', borderRight: '1px solid rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, bgcolor: 'primary.dark' }}>
        <Store size={24} color="#64ffda" />
        <Typography variant="h6" color="secondary.main" fontWeight="bold">Office DEPOT</Typography>
      </Box>

      {/* User Profile Summary */}
      <Box sx={{ p: 3, textAlign: 'center', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
        <Avatar sx={{ width: 64, height: 64, mx: 'auto', mb: 1, bgcolor: 'primary.main', fontSize: 24, fontWeight: 'bold' }}>R</Avatar>
        <Typography variant="subtitle1" fontWeight={700}>Rahul Sharma</Typography>
        <Typography variant="body2" color="text.secondary">Customer ⭐ 4.9</Typography>
      </Box>

      <List sx={{ flexGrow: 1, px: 2, pt: 2 }}>
        {[
          { text: 'Marketplace', icon: <ShoppingBag size={20} />, id: 'marketplace' },
          { text: 'Messages', icon: <Badge badgeContent={2} color="secondary"><MessageSquare size={20} /></Badge>, id: 'messages' },
          { text: 'Wishlist', icon: <Heart size={20} />, id: 'wishlist' },
          { text: 'Followed Sellers', icon: <Store size={20} />, id: 'sellers' },
          { text: 'My Profile', icon: <User size={20} />, id: 'profile' },
        ].map((item) => (
          <ListItem key={item.id} disablePadding sx={{ mb: 1 }}>
            <ListItemButton 
              selected={activeTab === item.id}
              onClick={() => { setActiveTab(item.id); setMobileOpen(false); }}
              sx={{ 
                borderRadius: 2,
                '&.Mui-selected': { bgcolor: 'rgba(10, 25, 47, 0.05)', color: 'primary.main' },
                '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.02)' }
              }}
            >
              <ListItemIcon sx={{ color: activeTab === item.id ? 'primary.main' : 'text.secondary', minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: 14, fontWeight: activeTab === item.id ? 600 : 500 }} />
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
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f4f7f6' }}>
      
      {/* Top App Bar */}
      <AppBar position="fixed" sx={{ width: { sm: `calc(100% - ${drawerWidth}px)` }, ml: { sm: `${drawerWidth}px` }, bgcolor: 'background.paper', color: 'text.primary', boxShadow: '0 1px 10px rgba(0,0,0,0.03)' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box display="flex" alignItems="center">
            <IconButton color="inherit" onClick={handleDrawerToggle} sx={{ mr: 2, display: { sm: 'none' } }}><MenuIcon /></IconButton>
            <Typography variant="h6" sx={{ fontWeight: 700, display: { xs: 'none', md: 'block' } }}>
              {activeTab === 'marketplace' ? 'Discover Laptops' : 
               activeTab === 'messages' ? 'Conversations' : 
               activeTab === 'wishlist' ? 'My Wishlist' : 
               activeTab === 'sellers' ? 'Following / Vendor Profile' : 'Profile Settings'}
            </Typography>
          </Box>

          {/* Global Search Bar (Only visible on Marketplace Tab) */}
          {activeTab === 'marketplace' && (
             <Paper component="form" sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: { xs: 200, sm: 400 }, borderRadius: 8, bgcolor: '#f0f4f8', boxShadow: 'none' }}>
                <IconButton sx={{ p: '10px' }} aria-label="search"><Search size={18} color="#0a192f" /></IconButton>
                <InputBase sx={{ ml: 1, flex: 1, fontSize: 14 }} placeholder="Search Dell, 16GB, M1..." inputProps={{ 'aria-label': 'search laptops' }} />
                <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
                <IconButton color="primary" sx={{ p: '10px' }} aria-label="filter"><Filter size={18} /></IconButton>
             </Paper>
          )}

        </Toolbar>
      </AppBar>

      {/* Sidebar Navigation */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer variant="temporary" open={mobileOpen} onClose={handleDrawerToggle} ModalProps={{ keepMounted: true }} sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth } }}>{drawer}</Drawer>
        <Drawer variant="permanent" sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: 'none' } }} open>{drawer}</Drawer>
      </Box>

      {/* Main Content Area */}
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, pt: { xs: 10, md: 11 }, overflowX: 'hidden', position: 'relative' }}>
        {activeTab === 'marketplace' && (
          <Grid container spacing={4}>
            {/* Filter Sidebar (Left, 3 columns) */}
            <Grid item xs={12} md={3} sx={{ display: { xs: 'none', md: 'block' } }}>
               <BuyerFilters />
            </Grid>
            {/* Feed (Right, 9 columns) */}
            <Grid item xs={12} md={9}>
               <MarketplaceFeed />
            </Grid>
          </Grid>
        )}

        {activeTab === 'messages' && (
           <Box sx={{ maxWidth: 1200, margin: '0 auto' }}>
              <MessagingInterface />
           </Box>
        )}

        {activeTab === 'sellers' && (
           <Box sx={{ maxWidth: 1200, margin: '0 auto' }}>
              <SellerProfile />
           </Box>
        )}

        {(activeTab === 'profile' || activeTab === 'wishlist') && (
           <Box sx={{ maxWidth: 1200, margin: '0 auto' }}>
              <CustomerProfile />
           </Box>
        )}

        {/* Floating AI Chatbot available on all tabs */}
        <AIChatbot />

      </Box>

    </Box>
  );
};

export default BuyerDashboard;
