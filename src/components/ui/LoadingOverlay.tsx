import { Backdrop, CircularProgress, Box, Typography } from '@mui/material'
import { useStore } from '../../store/useStore'

export default function LoadingOverlay() {
  const isLoading = useStore((state) => state.isLoading)
  const loadProgress = useStore((state) => state.loadProgress)
  const fileName = useStore((state) => state.currentFile?.fileName)

  return (
    <Backdrop
      sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
      open={isLoading}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <CircularProgress color="inherit" />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading {fileName || 'point cloud'}...
        </Typography>
        {loadProgress > 0 && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            {loadProgress}%
          </Typography>
        )}
      </Box>
    </Backdrop>
  )
}
