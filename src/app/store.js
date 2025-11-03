import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import songsReducer from '../features/songs/songsSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    songs: songsReducer,
  },
})
