import React from 'react'
import AddEditSong from '../components/Songs/AddEditSong'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function EditSongPage() {
  const { id } = useParams()
  const song = useSelector((s) => s.songs.songs.find((x) => x.id === id))
  const user = useSelector((s) => s.auth.currentUser)
  if (!song) return <div>Song not found</div>
  if (song.userId !== user.id) return <div>Access denied</div>
  return <AddEditSong existingSong={song} currentUser={user} />
}
