import React from 'react'
import { Dialog, DialogTitle, DialogContent, IconButton, Box, Typography } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'

export default function PlayModal({ open, onClose, song }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6">{song?.title || 'Play Song'}</Typography>
        <IconButton onClick={onClose}><CloseIcon /></IconButton>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ textAlign: 'center', py: 2 }}>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>{song?.singer}</Typography>
          {song?.audioUrl ? (
            <audio controls src={song.audioUrl} style={{ width: '100%' }} />
          ) : (
            <Typography color="text.secondary">No audio uploaded.</Typography>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  )
}
