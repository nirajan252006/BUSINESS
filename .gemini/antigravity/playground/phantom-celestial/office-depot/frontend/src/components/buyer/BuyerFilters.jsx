import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Card,
  CardContent,
  Slider,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Divider,
  Button
} from '@mui/material';

const BuyerFilters = () => {
  const [priceRange, setPriceRange] = useState([10000, 150000]);

  const handlePriceChange = (event, newValue) => {
    setPriceRange(newValue);
  };

  return (
    <Card sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)', position: 'sticky', top: 100 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={700} color="primary.main" mb={3}>
          Refine Search
        </Typography>

        {/* Price Filter */}
        <Box mb={4}>
          <Typography variant="subtitle2" fontWeight={600} mb={1}>Price Range (₹)</Typography>
          <Slider
            value={priceRange}
            onChange={handlePriceChange}
            valueLabelDisplay="auto"
            min={5000}
            max={200000}
            step={5000}
            sx={{ color: 'secondary.main', '& .MuiSlider-thumb': { bgcolor: 'primary.dark' } }}
          />
          <Box display="flex" justifyContent="space-between" mt={1}>
            <Typography variant="body2" color="text.secondary">₹{priceRange[0].toLocaleString()}</Typography>
            <Typography variant="body2" color="text.secondary">₹{priceRange[1].toLocaleString()}</Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Location (Radius) Filter Phase 2 */}
        <Box mb={4}>
          <Typography variant="subtitle2" fontWeight={600} mb={1}>Distance (Radius)</Typography>
          <Slider
            defaultValue={15}
            valueLabelDisplay="auto"
            min={5}
            max={50}
            step={5}
            marks={[
              { value: 5, label: '5km' },
              { value: 25, label: '25km' },
              { value: 50, label: '50km' },
            ]}
            sx={{ color: 'secondary.main', '& .MuiSlider-thumb': { bgcolor: 'primary.dark' }, '& .MuiSlider-markLabel': { fontSize: 10 } }}
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Brands */}
        <Box mb={4}>
          <Typography variant="subtitle2" fontWeight={600} mb={1}>Brands</Typography>
          <FormGroup>
            {['Apple', 'Dell', 'HP', 'Lenovo', 'Asus'].map(brand => (
              <FormControlLabel key={brand} control={<Checkbox size="small" />} label={<Typography variant="body2">{brand}</Typography>} />
            ))}
          </FormGroup>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Processor */}
        <Box mb={4}>
          <Typography variant="subtitle2" fontWeight={600} mb={1}>Processor / Gen</Typography>
          <FormGroup>
            {['M1/M2/M3 (Apple)', 'Intel Core i9/i7', 'Intel Core i5', 'AMD Ryzen'].map(cpu => (
              <FormControlLabel key={cpu} control={<Checkbox size="small" />} label={<Typography variant="body2">{cpu}</Typography>} />
            ))}
          </FormGroup>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Condition */}
        <Box mb={4}>
          <Typography variant="subtitle2" fontWeight={600} mb={1}>Condition</Typography>
          <FormGroup>
            {['New (Sealed)', 'Like New', 'Excellent', 'Good'].map(cond => (
              <FormControlLabel key={cond} control={<Checkbox size="small" />} label={<Typography variant="body2">{cond}</Typography>} />
            ))}
          </FormGroup>
        </Box>

        <Button fullWidth variant="contained" disableElevation sx={{ bgcolor: 'rgba(10, 25, 47, 0.05)', color: 'primary.dark', fontWeight: 600, '&:hover': { bgcolor: 'rgba(100, 255, 218, 0.2)' } }}>
          Reset Filters
        </Button>

      </CardContent>
    </Card>
  );
};

export default BuyerFilters;
