import React from 'react'
import { Provider } from 'react-redux'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { store } from './app/store'
import NavBar from './components/Layout/NavBar'
import ProtectedRoute from './components/Layout/ProtectedRoute'
import Login from './components/Auth/Login'
import SignUp from './components/Auth/SignUp'
import SongList from './pages/SongList'
import AddSongPage from './pages/AddSongPage'
import EditSongPage from './pages/EditSongPage'
import { CssBaseline, Container } from '@mui/material'

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <CssBaseline />
        <NavBar />
        <Container maxWidth="lg" sx={{ mt: 3 }}>
          <Routes>
            <Route path="/" element={<ProtectedRoute><SongList /></ProtectedRoute>} />
            <Route path="/add" element={<ProtectedRoute><AddSongPage /></ProtectedRoute>} />
            <Route path="/edit/:id" element={<ProtectedRoute><EditSongPage /></ProtectedRoute>} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </Container>
      </BrowserRouter>
    </Provider>
  )
}
