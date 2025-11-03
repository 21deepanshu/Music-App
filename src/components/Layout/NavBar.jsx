import React from 'react'
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../../features/auth/authSlice'
import MusicNoteIcon from '@mui/icons-material/MusicNote'

export default function NavBar() {
  const user = useSelector((s) => s.auth.currentUser)
  const dispatch = useDispatch()
  const nav = useNavigate()

  return (
    <AppBar position="static" sx={{ backgroundColor: '#0f172a' }}>
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1 }}>
          <MusicNoteIcon sx={{ fontSize: 28 }} />
          <Typography variant="h6">Music App</Typography>
        </Box>

        {user ? (
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Button component={Link} to="/" sx={{ textTransform: 'none', color: '#fff' }} size="small">My Songs</Button>
            <Button component={Link} to="/add" sx={{ textTransform: 'none', color: '#fff' }} size="small">Add</Button>
            <Typography sx={{ color: '#fff', ml: 1 }}>{user.name}</Typography>
            <Button
              onClick={() => {
                dispatch(logout())
                nav('/login')
              }}
              sx={{ textTransform: 'none', color: '#fff' }}
              size="small"
            >
              Logout
            </Button>
          </Box>
        ) : (
          <Box>
            <Button component={Link} to="/login" sx={{ textTransform: 'none', color: '#fff' }} size="small">Login</Button>
            <Button component={Link} to="/signup" sx={{ textTransform: 'none', color: '#fff' }} size="small">Sign Up</Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  )
}
