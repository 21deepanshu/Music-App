import React from 'react'
import AddEditSong from '../components/Songs/AddEditSong'
import { useSelector } from 'react-redux'

export default function AddSongPage() {
  const user = useSelector((s) => s.auth.currentUser)
  return <AddEditSong currentUser={user} />
}
