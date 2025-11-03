import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { TextField, Container, Typography, Paper, Box, Button, IconButton } from '@mui/material'
import { useDispatch } from 'react-redux'
import { addSong, updateSong } from '../../features/songs/songsSlice'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import LoadingButton from '../common/LoadingButton'
import CloseIcon from '@mui/icons-material/Close'

export default function AddEditSong({ existingSong, currentUser }) {
  const dispatch = useDispatch()
  const nav = useNavigate()
  const [loading, setLoading] = useState(false)
  const [selectedFileName, setSelectedFileName] = useState('')
  const [selectedAudioUrl, setSelectedAudioUrl] = useState('')
  const [previewOpen, setPreviewOpen] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: existingSong || { title: '', singer: '', year: new Date().getFullYear(), audioUrl: '' },
  })

  useEffect(() => {
    if (existingSong) {
      setValue('title', existingSong.title)
      setValue('singer', existingSong.singer)
      setValue('year', existingSong.year)
      setValue('audioUrl', existingSong.audioUrl || '')
      if (existingSong.audioUrl) {
        setSelectedFileName(existingSong.fileName || '')
        setSelectedAudioUrl(existingSong.audioUrl)
      }
    }
  }, [existingSong, setValue])

  const onFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setSelectedFileName(file.name)
    const reader = new FileReader()
    reader.onload = (ev) => {
      setValue('audioUrl', ev.target.result)
      setSelectedAudioUrl(ev.target.result)
      setPreviewOpen(true)
    }
    reader.readAsDataURL(file)
  }

  const removeFile = () => {
    setSelectedFileName('')
    setSelectedAudioUrl('')
    setValue('audioUrl', '')
    setPreviewOpen(false)
  }

  const onSubmit = (data) => {
    setLoading(true)
    setTimeout(() => {
      const payload = {
        ...data,
        audioUrl: data.audioUrl || '',
        fileName: selectedFileName || (existingSong?.fileName || ''),
      }
      if (existingSong) {
        dispatch(updateSong({ ...existingSong, ...payload }))
      } else {
        dispatch(addSong({ ...payload, id: uuidv4(), userId: currentUser.id, createdAt: Date.now() }))
      }
      setLoading(false)
      nav('/')
    }, 700)
  }

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" mb={2}>{existingSong ? 'Edit Song' : 'Add New Song'}</Typography>

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Title"
            fullWidth
            {...register('title', { required: 'Title required' })}
            error={!!errors.title}
            helperText={errors.title?.message}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Singer"
            fullWidth
            {...register('singer', { required: 'Singer required' })}
            error={!!errors.singer}
            helperText={errors.singer?.message}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Year"
            fullWidth
            {...register('year', {
              required: 'Year required',
              validate: (v) => !isNaN(v) && v >= 1900 && v <= new Date().getFullYear() || 'Invalid year',
            })}
            error={!!errors.year}
            helperText={errors.year?.message}
            sx={{ mb: 2 }}
          />

          <Box sx={{ mb: 2, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            <Button variant="outlined" component="label" sx={{ textTransform: 'none' }}>
              {selectedFileName ? 'Change file' : 'Upload Audio'}
              <input type="file" accept="audio/*" hidden onChange={onFile} />
            </Button>

            {selectedFileName ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2">{selectedFileName}</Typography>
                <IconButton onClick={removeFile} size="small"><CloseIcon fontSize="small" /></IconButton>
                <Button variant="text" onClick={() => setPreviewOpen((p) => !p)} sx={{ textTransform: 'none' }}>
                  {previewOpen ? 'Hide preview' : 'Preview'}
                </Button>
              </Box>
            ) : (
              <Typography variant="body2" color="text.secondary">No audio selected</Typography>
            )}
          </Box>

          {previewOpen && selectedAudioUrl && (
            <Box sx={{ mb: 2 }}>
              <audio controls src={selectedAudioUrl} style={{ width: '100%' }} />
            </Box>
          )}

          <LoadingButton loading={loading} type="submit" variant="contained" fullWidth sx={{ textTransform: 'uppercase', py: 1 }}>
            {existingSong ? 'Save Changes' : 'Add Song'}
          </LoadingButton>
        </Box>
      </Paper>
    </Container>
  )
}
