import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { signup } from '../../features/auth/authSlice'
import { useNavigate, Link } from 'react-router-dom'
import {
  TextField,
  Container,
  Typography,
  Alert,
  Box,
  IconButton,
  InputAdornment,
  Paper,
} from '@mui/material'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import LoadingButton from '../common/LoadingButton'

export default function SignUp() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const error = useSelector((s) => s.auth.error)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    setLoading(true)
    setTimeout(() => {
      dispatch(signup(data))
      setLoading(false)
      const session = JSON.parse(localStorage.getItem('session'))
      if (session) navigate('/')
    }, 700)
  }

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" mb={2}>Create Account</Typography>
        {error && <Alert severity="error">{error}</Alert>}
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Name"
            fullWidth
            {...register('name', { required: 'Name is required' })}
            error={!!errors.name}
            helperText={errors.name?.message}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Email"
            fullWidth
            {...register('email', {
              required: 'Email required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Password"
            type={showPassword ? 'text' : 'password'}
            fullWidth
            {...register('password', { required: 'Password required', minLength: 6 })}
            error={!!errors.password}
            helperText={errors.password?.message}
            sx={{ mb: 2 }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword((s) => !s)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="Confirm Password"
            type={showConfirm ? 'text' : 'password'}
            fullWidth
            {...register('confirm', {
              required: 'Confirm password',
              validate: (val) => val === watch('password') || 'Passwords must match',
            })}
            error={!!errors.confirm}
            helperText={errors.confirm?.message}
            sx={{ mb: 2 }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowConfirm((s) => !s)} edge="end">
                    {showConfirm ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <LoadingButton loading={loading} type="submit" variant="contained" fullWidth sx={{ textTransform: 'uppercase', py: 1 }}>
            Sign Up
          </LoadingButton>
        </Box>
        <Typography mt={2}>Already registered? <Link to="/login">Login</Link></Typography>
      </Paper>
    </Container>
  )
}
