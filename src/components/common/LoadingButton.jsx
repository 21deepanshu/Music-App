import React from 'react'
import { Button, CircularProgress } from '@mui/material'

export default function LoadingButton({ loading, children, ...rest }) {
    return (
        <Button disabled={loading} {...rest} sx={{ textTransform: 'none' }}>
            {loading ? <CircularProgress size={20} /> : children}
        </Button>
    )
}
