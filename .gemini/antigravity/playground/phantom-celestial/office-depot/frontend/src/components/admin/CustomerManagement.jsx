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
  TextField,
  InputAdornment
} from '@mui/material';
import { MoreVertical, Search } from 'lucide-react';

const mockCustomers = [
  { id: 'C001', name: 'Rahul Sharma', email: 'rahul.s@example.com', joinDate: '2026-01-15', status: 'Active', purchases: 2 },
  { id: 'C002', name: 'Priya Patel', email: 'priya.p@example.com', joinDate: '2026-02-02', status: 'Active', purchases: 1 },
  { id: 'C003', name: 'Amit Kumar', email: 'amit.k@example.com', joinDate: '2026-03-05', status: 'Inactive', purchases: 0 },
  { id: 'C004', name: 'Neha Gupta', email: 'neha.g@example.com', joinDate: '2026-03-10', status: 'Active', purchases: 3 },
];

const CustomerManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = mockCustomers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={700} color="primary.main">
          Customer Management
        </Typography>
        <TextField
          size="small"
          placeholder="Search customers..."
          variant="outlined"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search size={18} color="#9e9e9e" />
              </InputAdornment>
            ),
          }}
          sx={{ bgcolor: 'white', borderRadius: 1 }}
        />
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ bgcolor: 'rgba(0,0,0,0.02)' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Join Date</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Purchases</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Status</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, color: 'text.secondary' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCustomers.map((row) => (
              <TableRow key={row.id} sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: 'rgba(0,0,0,0.01)' } }}>
                <TableCell component="th" scope="row">{row.id}</TableCell>
                <TableCell fontWeight={500}>{row.name}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.joinDate}</TableCell>
                <TableCell>{row.purchases}</TableCell>
                <TableCell>
                  <Chip 
                    label={row.status} 
                    size="small" 
                    color={row.status === 'Active' ? 'success' : 'default'}
                    sx={{ fontWeight: 500 }}
                  />
                </TableCell>
                <TableCell align="right">
                  <IconButton size="small"><MoreVertical size={18} /></IconButton>
                </TableCell>
              </TableRow>
            ))}
            {filteredCustomers.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                  No customers found matching "{searchTerm}"
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default CustomerManagement;
