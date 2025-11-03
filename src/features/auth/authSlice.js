import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid'

const loadUsers = () => JSON.parse(localStorage.getItem('users') || '[]')
const saveUsers = (u) => localStorage.setItem('users', JSON.stringify(u))
const loadSession = () => JSON.parse(localStorage.getItem('session') || 'null')

const initialState = {
  users: loadUsers(),
  currentUser: loadSession(),
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signup(state, action) {
      const { name, email, password } = action.payload
      const exists = state.users.find((u) => u.email === email)
      if (exists) {
        state.error = 'Email already registered'
        return
      }
      const newUser = { id: uuidv4(), name, email, password }
      state.users.push(newUser)
      saveUsers(state.users)
      state.currentUser = { id: newUser.id, name: newUser.name, email: newUser.email }
      localStorage.setItem('session', JSON.stringify(state.currentUser))
      state.error = null
    },
    login(state, action) {
      const { email, password } = action.payload
      const user = state.users.find((u) => u.email === email && u.password === password)
      if (!user) {
        state.error = 'Invalid credentials'
        return
      }
      state.currentUser = { id: user.id, name: user.name, email: user.email }
      localStorage.setItem('session', JSON.stringify(state.currentUser))
      state.error = null
    },
    logout(state) {
      state.currentUser = null
      localStorage.removeItem('session')
    },
    clearError(state) {
      state.error = null
    },
  },
})

export const { signup, login, logout, clearError } = authSlice.actions
export default authSlice.reducer
