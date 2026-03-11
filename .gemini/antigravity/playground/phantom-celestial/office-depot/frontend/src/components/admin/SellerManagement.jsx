import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper,
  Chip,
  IconButton,
  Button
} from '@mui/material';
import { MoreVertical, ShieldAlert, ShieldCheck } from 'lucide-react';

const mockSellers = [
  { id: 'S001', shopName: 'Tech Haven', owner: 'Vikram Singh', location: 'Indiranagar', status: 'Verified', rating: 4.8 },
  { id: 'S002', shopName: 'Koramangala Laptops', owner: 'Arjun Reddy', location: 'Koramangala', status: 'Pending', rating: 0 },
  { id: 'S003', shopName: 'Byte Computers', owner: 'Sunil Kumar', location: 'Jayanagar', status: 'Verified', rating: 4.2 },
];

const SellerManagement = () => {
  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={700} color="primary.main">
          Seller Management
        </Typography>
        <Button variant="contained" color="primary" disableElevation>
          Invite Seller
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ bgcolor: 'rgba(0,0,0,0.02)' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Shop ID</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Shop Name</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Owner</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Rating</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Status</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, color: 'text.secondary' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockSellers.map((row) => (
              <TableRow key={row.id} sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: 'rgba(0,0,0,0.01)' } }}>
                <TableCell component="th" scope="row">{row.id}</TableCell>
                <TableCell fontWeight={600} color="primary.main">{row.shopName}</TableCell>
                <TableCell>{row.owner}</TableCell>
                <TableCell>{row.location}</TableCell>
                <TableCell>{row.rating > 0 ? `${row.rating} ⭐` : 'Unrated'}</TableCell>
                <TableCell>
                  <Chip 
                    icon={row.status === 'Verified' ? <ShieldCheck size={14} /> : <ShieldAlert size={14} />}
                    label={row.status} 
                    size="small" 
                    color={row.status === 'Verified' ? 'success' : 'warning'}
                    variant={row.status === 'Verified' ? 'filled' : 'outlined'}
                    sx={{ fontWeight: 600 }}
                  />
                </TableCell>
                <TableCell align="right">
                  <IconButton size="small"><MoreVertical size={18} /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default SellerManagement;
