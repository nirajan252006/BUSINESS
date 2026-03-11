import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Card,
  CardContent,
  CardMedia,
  Grid,
  Button,
  Chip,
  Divider,
  Stack,
  Alert,
  AlertTitle
} from '@mui/material';
import { CheckCircle2, XCircle, Info } from 'lucide-react';

const mockApprovals = [
  { 
    id: 'P001', 
    seller: 'Tech Haven (S001)', 
    title: 'Dell XPS 13 - 16GB RAM / 512GB SSD', 
    price: '₹45,000',
    condition: 'Excellent',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&q=80',
    aiFlag: null,
    time: '2 hours ago'
  },
  { 
    id: 'P002', 
    seller: 'Koramangala Laptops (S002)', 
    title: 'MacBook Pro M1 - Brand New Box Open', 
    price: '₹20,000',
    condition: 'Like New',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80',
    aiFlag: { type: 'Pricing Alert', msg: 'Price is 60% below AI predicted market value (₹50k).' },
    time: '4 hours ago'
  }
];

const PostApprovals = () => {
  const [approvals, setApprovals] = useState(mockApprovals);

  const handleAction = (id, action) => {
    // Basic filter to mock approval/rejection
    setApprovals(approvals.filter(a => a.id !== id));
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={700} color="primary.main">
          Post Approvals Queue
        </Typography>
        <Chip label={`${approvals.length} Pending`} color="secondary" sx={{ fontWeight: 'bold', color: 'primary.dark' }} />
      </Box>

      {approvals.length === 0 ? (
        <Card sx={{ bgcolor: 'rgba(0,0,0,0.02)', border: '1px dashed #ccc', p: 8, textAlign: 'center', borderRadius: 3, boxShadow: 'none' }}>
          <CheckCircle2 color="#4caf50" size={48} style={{ margin: '0 auto 16px' }} />
          <Typography variant="h6" color="text.secondary">All caught up!</Typography>
          <Typography variant="body2" color="text.secondary">No pending posts from sellers.</Typography>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {approvals.map(post => (
            <Grid item xs={12} lg={6} key={post.id}>
              <Card sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', height: '100%' }}>
                <CardMedia
                  component="img"
                  sx={{ width: { xs: '100%', sm: 200 }, height: { xs: 200, sm: '100%' }, objectFit: 'cover' }}
                  image={post.image}
                  alt={post.title}
                />
                <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <CardContent sx={{ flex: '1 0 auto' }}>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        {post.seller}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {post.time}
                      </Typography>
                    </Box>
                    <Typography variant="subtitle1" fontWeight={700} color="primary.main" gutterBottom sx={{ lineHeight: 1.2 }}>
                      {post.title}
                    </Typography>
                    
                    <Stack direction="row" spacing={1} mb={2}>
                      <Chip label={post.price} size="small" color="primary" variant="outlined" sx={{ fontWeight: 'bold' }} />
                      <Chip label={post.condition} size="small" sx={{ bgcolor: 'rgba(0,0,0,0.05)' }} />
                    </Stack>

                    {post.aiFlag && (
                      <Alert severity="warning" icon={<Info size={18} />} sx={{ mb: 2, borderRadius: 2, py: 0, '& .MuiAlert-message': { py: 1.5 } }}>
                        <AlertTitle sx={{ fontSize: '0.8rem', mb: 0, fontWeight: 700 }}>{post.aiFlag.type}</AlertTitle>
                        <Typography variant="caption">{post.aiFlag.msg}</Typography>
                      </Alert>
                    )}
                  </CardContent>
                  
                  <Divider />
                  
                  <Box sx={{ display: 'flex', p: 2, gap: 2 }}>
                    <Button 
                      fullWidth 
                      variant="outlined" 
                      color="error" 
                      onClick={() => handleAction(post.id, 'reject')}
                      startIcon={<XCircle size={18} />}
                    >
                      Reject
                    </Button>
                    <Button 
                      fullWidth 
                      variant="contained" 
                      color="success" 
                      disableElevation
                      onClick={() => handleAction(post.id, 'approve')}
                      startIcon={<CheckCircle2 size={18} />}
                    >
                      Approve
                    </Button>
                  </Box>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default PostApprovals;
