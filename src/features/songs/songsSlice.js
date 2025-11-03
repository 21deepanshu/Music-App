import { createSlice } from '@reduxjs/toolkit'

const loadSongs = () => JSON.parse(localStorage.getItem('songs') || '[]')
const saveSongs = (s) => localStorage.setItem('songs', JSON.stringify(s))

const initialState = {
  songs: loadSongs(), // empty by default
}

const songsSlice = createSlice({
  name: 'songs',
  initialState,
  reducers: {
    addSong(state, action) {
      state.songs.push(action.payload)
      saveSongs(state.songs)
    },
    updateSong(state, action) {
      const idx = state.songs.findIndex((s) => s.id === action.payload.id)
      if (idx >= 0) state.songs[idx] = action.payload
      saveSongs(state.songs)
    },
    deleteSong(state, action) {
      state.songs = state.songs.filter((s) => s.id !== action.payload)
      saveSongs(state.songs)
    },
  },
})

export const { addSong, updateSong, deleteSong } = songsSlice.actions
export default songsSlice.reducer
