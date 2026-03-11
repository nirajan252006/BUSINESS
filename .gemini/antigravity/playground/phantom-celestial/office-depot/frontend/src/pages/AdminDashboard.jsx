import React, { useState } from 'react';
import { 
  Box, 
  Drawer, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  ListItemButton,
  Typography, 
  AppBar, 
  Toolbar,
  IconButton,
  Avatar
} from '@mui/material';
import { 
  LayoutDashboard, 
  Users, 
  Store, 
  FileCheck2, 
  LogOut,
  Menu as MenuIcon
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SalesMetrics from '../components/admin/SalesMetrics';
import CustomerManagement from '../components/admin/CustomerManagement';
import SellerManagement from '../components/admin/SellerManagement';
import PostApprovals from '../components/admin/PostApprovals';

const drawerWidth = 260;

const SidebarMenu = [
  { text: 'Sales Overview', icon: <LayoutDashboard size={20} />, id: 'sales' },
  { text: 'Customer Mgmt', icon: <Users size={20} />, id: 'customers' },
  { text: 'Seller Mgmt', icon: <Store size={20} />, id: 'sellers' },
  { text: 'Post Approvals', icon: <FileCheck2 size={20} />, id: 'approvals' },
];

const AdminDashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('sales');
  const navigate = useNavigate();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    navigate('/login');
  };

  const drawer = (
    <Box sx={{ bgcolor: 'primary.dark', height: '100%', color: 'white', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Typography variant="h6" color="secondary.main" fontWeight="bold">
          Admin Panel
        </Typography>
      </Box>
      <List sx={{ flexGrow: 1, px: 2 }}>
        {SidebarMenu.map((item) => (
          <ListItem key={item.id} disablePadding sx={{ mb: 1 }}>
            <ListItemButton 
              selected={activeTab === item.id}
              onClick={() => { setActiveTab(item.id); setMobileOpen(false); }}
              sx={{ 
                borderRadius: 2,
                '&.Mui-selected': {
                  bgcolor: 'rgba(100, 255, 218, 0.1)',
                  color: 'secondary.main',
                  '&:hover': { bgcolor: 'rgba(100, 255, 218, 0.2)' }
                },
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)' }
              }}
            >
              <ListItemIcon sx={{ color: activeTab === item.id ? 'secondary.main' : 'inherit', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: 14, fontWeight: activeTab === item.id ? 600 : 400 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ p: 2 }}>
        <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: '#ef5350', '&:hover': { bgcolor: 'rgba(239, 83, 80, 0.1)' } }}>
          <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}><LogOut size={20} /></ListItemIcon>
          <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: 14 }} />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar 
        position="fixed" 
        sx={{ 
          width: { sm: `calc(100% - ${drawerWidth}px)` }, 
          ml: { sm: `${drawerWidth}px` },
          bgcolor: 'background.paper',
          color: 'text.primary',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
        }}
      >
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={handleDrawerToggle} sx={{ mr: 2, display: { sm: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            {SidebarMenu.find(m => m.id === activeTab)?.text}
          </Typography>
          <Avatar sx={{ bgcolor: 'secondary.main', color: 'primary.dark', width: 36, height: 36, fontWeight: 'bold' }}>AD</Avatar>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer variant="temporary" open={mobileOpen} onClose={handleDrawerToggle} ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth } }}>
          {drawer}
        </Drawer>
        <Drawer variant="permanent"
          sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: 'none' } }} open>
          {drawer}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, p: 3, pt: 10 }}>
        {activeTab === 'sales' && <SalesMetrics />}
        {activeTab === 'customers' && <CustomerManagement />}
        {activeTab === 'sellers' && <SellerManagement />}
        {activeTab === 'approvals' && <PostApprovals />}
      </Box>
    </Box>
  );
};

export default AdminDashboard;
