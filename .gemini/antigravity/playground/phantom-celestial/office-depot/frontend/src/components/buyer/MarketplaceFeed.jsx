import React from 'react';
import { 
  Box, 
  Typography, 
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Grid,
  Button,
  IconButton,
  Chip,
  Avatar,
  Rating,
  Divider
} from '@mui/material';
import { 
  Heart,
  MessageSquare,
  Cpu,
  HardDrive,
  Monitor
} from 'lucide-react';

const mockListings = [
  {
    id: 1,
    title: 'MacBook Pro M3 Max 14"',
    price: 185000,
    condition: 'Like New',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600',
    specs: { cpu: 'Apple M3 Max', ram: '36GB', storage: '1TB SSD' },
    seller: { name: 'Tech Haven', rating: 4.9, avatar: 'TH', initial: 'TH', isVerified: true },
    postedTime: '2h ago'
  },
  {
    id: 2,
    title: 'Dell XPS 13 (9315)',
    price: 65000,
    condition: 'Excellent',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=600',
    specs: { cpu: 'Core i7 12th', ram: '16GB', storage: '512GB NVMe' },
    seller: { name: 'Vikram IT', rating: 4.5, initial: 'V', isVerified: false },
    postedTime: '5h ago'
  },
  {
    id: 3,
    title: 'Lenovo ThinkPad X1 Carbon Gen 10',
    price: 82000,
    condition: 'Good',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=600',
    specs: { cpu: 'Core i7 1260P', ram: '16GB', storage: '512GB SSD' },
    seller: { name: 'Corporate Resell', rating: 4.8, initial: 'CR', isVerified: true },
    postedTime: '1d ago'
  },
  {
    id: 4,
    title: 'ASUS ROG Zephyrus G14',
    price: 95000,
    condition: 'Like New',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=600', 
    specs: { cpu: 'Ryzen 9 6900HS', ram: '16GB DDR5', storage: '1TB Gen4' },
    seller: { name: 'Gamer Gear', rating: 4.2, initial: 'GG', isVerified: false },
    postedTime: '2d ago'
  }
];

const ListingCard = ({ item }) => (
  <Card sx={{ 
    height: '100%', 
    display: 'flex', 
    flexDirection: 'column', 
    borderRadius: 3, 
    boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 12px 24px rgba(10, 25, 47, 0.08)'
    }
  }}>
    <Box position="relative">
      <CardMedia
        component="img"
        height="180"
        image={item.image}
        alt={item.title}
        sx={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}
      />
      <Box position="absolute" top={12} right={12}>
        <IconButton sx={{ bgcolor: 'rgba(255,255,255,0.9)', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', '&:hover':{ bgcolor: 'white', color: '#e53935' } }} size="small">
          <Heart size={18} />
        </IconButton>
      </Box>
      <Box position="absolute" top={12} left={12}>
        <Chip label={item.condition} size="small" sx={{ bgcolor: 'rgba(100, 255, 218, 0.9)', color: 'primary.dark', fontWeight: 600, backdropFilter: 'blur(4px)' }} />
      </Box>
    </Box>

    <CardContent sx={{ flexGrow: 1, p: 2 }}>
      <Typography gutterBottom variant="h6" fontWeight={700} noWrap sx={{ fontSize: '1.1rem' }}>
        {item.title}
      </Typography>
      <Typography variant="h5" color="primary.main" fontWeight={800} mb={2}>
        ₹{item.price.toLocaleString('en-IN')}
      </Typography>

      {/* Specs Badges */}
      <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
        <Box display="flex" alignItems="center" gap={0.5} bgcolor="#f0f4f8" px={1} py={0.5} borderRadius={1}>
           <Cpu size={14} color="#546e7a" />
           <Typography variant="caption" color="text.secondary" fontWeight={500}>{item.specs.cpu}</Typography>
        </Box>
        <Box display="flex" alignItems="center" gap={0.5} bgcolor="#f0f4f8" px={1} py={0.5} borderRadius={1}>
           <Monitor size={14} color="#546e7a" />
           <Typography variant="caption" color="text.secondary" fontWeight={500}>{item.specs.ram}</Typography>
        </Box>
        <Box display="flex" alignItems="center" gap={0.5} bgcolor="#f0f4f8" px={1} py={0.5} borderRadius={1}>
           <HardDrive size={14} color="#546e7a" />
           <Typography variant="caption" color="text.secondary" fontWeight={500}>{item.specs.storage}</Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 1.5 }} />

      {/* Seller Mini Profile */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mt={1}>
        <Box display="flex" alignItems="center" gap={1}>
          <Avatar sx={{ width: 28, height: 28, bgcolor: 'secondary.main', color: 'primary.dark', fontSize: 12, fontWeight: 'bold' }}>
            {item.seller.initial}
          </Avatar>
          <Box>
            <Typography variant="body2" fontWeight={600} noWrap sx={{ maxWidth: 100 }}>{item.seller.name}</Typography>
            <Box display="flex" alignItems="center">
               <Rating value={item.seller.rating} precision={0.1} readOnly size="small" sx={{ fontSize: 12 }} />
               <Typography variant="caption" color="text.secondary" ml={0.5}>({item.seller.rating})</Typography>
            </Box>
          </Box>
        </Box>
        <Typography variant="caption" color="text.secondary">{item.postedTime}</Typography>
      </Box>
    </CardContent>

    <CardActions sx={{ p: 2, pt: 0, gap: 1 }}>
      <Button 
        variant="contained" 
        fullWidth 
        disableElevation
        sx={{ borderRadius: 2, fontWeight: 700, py: 1 }}
      >
        Buy Now
      </Button>
      <Button 
        variant="outlined" 
        fullWidth 
        startIcon={<MessageSquare size={16} />}
        sx={{ borderRadius: 2, fontWeight: 600, py: 1, borderWidth: 2, '&:hover': { borderWidth: 2 } }}
      >
        Message Seller
      </Button>
    </CardActions>
  </Card>
);

const MarketplaceFeed = () => {
  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} px={1}>
        <Typography variant="h5" fontWeight={700} color="primary.main">
          Just Listed in Bangalore
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Showing 248 results
        </Typography>
      </Box>
      <Grid container spacing={3}>
        {mockListings.map((item) => (
          <Grid item key={item.id} xs={12} sm={6} lg={4}>
            <ListingCard item={item} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default MarketplaceFeed;
