import React from 'react'
import {
  Paper,
  Grid,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Box,
  Slider,
  IconButton,
  Tooltip,
} from '@mui/material'
import RefreshIcon from '@mui/icons-material/Refresh'

export default function SongFilters({ filters, setFilters, singerOptions = [], yearMin = 1900, yearMax = new Date().getFullYear() }) {
  const reset = () => {
    setFilters({
      search: '',
      singer: '',
      alpha: '',
      yearRange: [yearMin, yearMax],
    })
  }

  const controlMinWidth = { minWidth: 160 }

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Grid container spacing={2} alignItems="center" justifyContent="space-between">
        <Grid item xs={12} md={4}>
          <TextField
            label="Search title..."
            variant="outlined"
            size="small"
            fullWidth
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </Grid>

        <Grid item xs={6} md="auto" sx={{ ...controlMinWidth }}>
          <FormControl fullWidth size="small">
            <InputLabel>Singer</InputLabel>
            <Select
              label="Singer"
              value={filters.singer}
              onChange={(e) => setFilters({ ...filters, singer: e.target.value })}
            >
              <MenuItem value="">All</MenuItem>
              {singerOptions.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={6} md="auto" sx={{ ...controlMinWidth }}>
          <FormControl fullWidth size="small">
            <InputLabel>Alphabet</InputLabel>
            <Select
              label="Alphabet"
              value={filters.alpha}
              onChange={(e) => setFilters({ ...filters, alpha: e.target.value })}
            >
              <MenuItem value="">All</MenuItem>
              {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={4}>
          <Box sx={{ px: 1 }}>
            <InputLabel sx={{ mb: 1 }}>Year range</InputLabel>
            <Slider
              value={filters.yearRange}
              onChange={(e, v) => setFilters({ ...filters, yearRange: v })}
              valueLabelDisplay="auto"
              min={yearMin}
              max={yearMax}
            />
          </Box>
        </Grid>

        <Grid item xs={12} md="auto" sx={{ textAlign: 'right' }}>
          <Tooltip title="Reset filters">
            <IconButton onClick={reset}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Grid>
      </Grid>
    </Paper>
  )
}
