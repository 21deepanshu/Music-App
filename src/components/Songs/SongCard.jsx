import { Card, CardContent, Typography, CardActions, Button } from '@mui/material'
import { Link } from 'react-router-dom'

export default function SongCard({ song, onDelete, onPlay }) {
  return (
    <Card sx={{ mb: 2, boxShadow: 3, borderRadius: 2 }}>
      <CardContent>
        <Typography variant="h6">{song.title}</Typography>
        <Typography color="text.secondary">{song.singer}</Typography>
        <Typography variant="caption">{song.year}</Typography>
      </CardContent>
      <CardActions>
        <Button size="small" sx={{ textTransform: 'none' }} onClick={() => onPlay(song)}>
          ▶ Play
        </Button>
        <Button
          size="small"
          sx={{ textTransform: 'none' }}
          component={Link}
          to={`/edit/${song.id}`}
        >
          ✏️ Edit
        </Button>
        <Button size="small" sx={{ textTransform: 'none' }} color="error" onClick={() => onDelete(song.id)}>
          🗑 Delete
        </Button>
      </CardActions>
    </Card>
  )
}
