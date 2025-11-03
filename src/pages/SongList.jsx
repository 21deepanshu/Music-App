import React, { useState, useMemo, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { deleteSong } from '../features/songs/songsSlice'
import {
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Box,
  Button,
  TableContainer,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import SongFilters from '../components/Songs/SongFilters'
import { useNavigate } from 'react-router-dom'
import LoadingButton from '../components/common/LoadingButton'
import PlayModal from '../components/common/PlayModal'
import ConfirmDialog from '../components/common/ConfirmDialog'

export default function SongList() {
  const { currentUser } = useSelector((s) => s.auth)
  const allSongs = useSelector((s) => s.songs.songs)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const userSongs = allSongs.filter((s) => s.userId === currentUser.id)

  const [filters, setFilters] = useState({
    search: '',
    singer: '',
    alpha: '',
    yearRange: [2000, new Date().getFullYear()],
  })

  const singers = useMemo(() => [...new Set(userSongs.map((s) => s.singer))], [userSongs])
  const years = userSongs.map((s) => s.year)
  const yearMin = years.length ? Math.min(...years) : 1900
  const yearMax = years.length ? Math.max(...years) : new Date().getFullYear()

  useEffect(() => {
    setFilters((f) => ({ ...f, yearRange: [yearMin || 1900, yearMax || new Date().getFullYear()] }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userSongs.length])

  const filtered = useMemo(() => {
    const [minY, maxY] = filters.yearRange || [yearMin, yearMax]
    return userSongs.filter((s) => {
      const matchSearch = s.title.toLowerCase().includes(filters.search.toLowerCase())
      const matchSinger = !filters.singer || s.singer === filters.singer
      const matchAlpha = !filters.alpha || s.title[0].toUpperCase() === filters.alpha
      const matchYear = s.year >= minY && s.year <= maxY
      return matchSearch && matchSinger && matchAlpha && matchYear
    })
  }, [userSongs, filters, yearMin, yearMax])

  const [playSong, setPlaySong] = useState(null)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [loadingDelete, setLoadingDelete] = useState(false)
  const [loadingPlayId, setLoadingPlayId] = useState(null)

  const openPlay = (song) => {
    setLoadingPlayId(song.id)
    setTimeout(() => {
      setLoadingPlayId(null)
      setPlaySong(song)
    }, 300)
  }

  const handleDeleteClick = (id) => {
    setDeletingId(id)
    setConfirmOpen(true)
  }

  const handleConfirmDelete = () => {
    setLoadingDelete(true)
    setTimeout(() => {
      dispatch(deleteSong(deletingId))
      setLoadingDelete(false)
      setConfirmOpen(false)
      setDeletingId(null)
    }, 700)
  }

  return (
    <>
      <Typography variant="h4" gutterBottom>My Songs</Typography>

      <SongFilters filters={filters} setFilters={setFilters} singerOptions={singers} yearMin={yearMin} yearMax={yearMax} />

      <Paper>
        <Box sx={{ p: 1, display: 'flex', justifyContent: 'flex-end' }}>
          <Button variant="contained" onClick={() => navigate('/add')} sx={{ textTransform: 'none' }}>
            Add New Song
          </Button>
        </Box>

        <TableContainer sx={{ px: 1 }}>
          <Table sx={{ minWidth: 650 }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ width: '45%' }}>Title</TableCell>
                <TableCell sx={{ width: '30%' }}>Singer</TableCell>
                <TableCell sx={{ width: '10%' }}>Year</TableCell>
                <TableCell sx={{ width: '15%' }}>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 6 }}>
                    No songs found. Click Add New Song to create one.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((song) => (
                  <TableRow key={song.id}>
                    <TableCell>{song.title}</TableCell>
                    <TableCell>{song.singer}</TableCell>
                    <TableCell>{song.year}</TableCell>
                    <TableCell sx={{ textWrap: "nowrap" }}>
                      <LoadingButton
                        loading={loadingPlayId === song.id}
                        variant="text"
                        onClick={() => openPlay(song)}
                        sx={{ textTransform: 'none', mr: 1 }}
                      >
                        <PlayArrowIcon />
                      </LoadingButton>

                      <IconButton onClick={() => navigate(`/edit/${song.id}`)} aria-label="edit">
                        <EditIcon />
                      </IconButton>

                      <LoadingButton
                        loading={loadingDelete && deletingId === song.id}
                        variant="text"
                        color="error"
                        onClick={() => handleDeleteClick(song.id)}
                        sx={{ textTransform: 'none' }}
                      >
                        <DeleteIcon />
                      </LoadingButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <PlayModal open={!!playSong} onClose={() => setPlaySong(null)} song={playSong} />

      <ConfirmDialog
        open={confirmOpen}
        title="Delete song"
        description="Are you sure you want to delete this song? This action cannot be undone."
        onCancel={() => { setConfirmOpen(false); setDeletingId(null); }}
        onConfirm={handleConfirmDelete}
        loading={loadingDelete}
      />
    </>
  )
}
