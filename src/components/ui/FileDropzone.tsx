import { useCallback } from 'react'
import { Paper, Typography } from '@mui/material'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import { useStore } from '../../store/useStore'

export default function FileDropzone() {
  const loadFile = useStore((state) => state.loadFile)
  const isLoading = useStore((state) => state.isLoading)

  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault()
      const files = Array.from(event.dataTransfer.files)
      const file = files[0]
      if (file) {
        loadFile(file)
      }
    },
    [loadFile]
  )

  const handleFileInput = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files
      if (files && files.length > 0) {
        loadFile(files[0])
      }
    },
    [loadFile]
  )

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
  }

  return (
    <Paper
      sx={{
        p: 4,
        m: 2,
        textAlign: 'center',
        border: '2px dashed',
        borderColor: 'primary.main',
        cursor: 'pointer',
        '&:hover': {
          bgcolor: 'action.hover',
        },
      }}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onClick={() => document.getElementById('file-input')?.click()}
    >
      <input
        id="file-input"
        type="file"
        accept=".ply,.bin"
        style={{ display: 'none' }}
        onChange={handleFileInput}
        disabled={isLoading}
      />
      <CloudUploadIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
      <Typography variant="h6" gutterBottom>
        {isLoading ? 'Loading...' : 'Drop point cloud file here'}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        or click to browse (.ply, .bin)
      </Typography>
    </Paper>
  )
}
