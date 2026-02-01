import { Snackbar, Alert } from '@mui/material'
import { useStore } from '../../store/useStore'

export default function ErrorNotification() {
  const error = useStore((state) => state.error)
  const clearError = useStore((state) => state.clearError)

  return (
    <Snackbar
      open={!!error}
      autoHideDuration={6000}
      onClose={clearError}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert onClose={clearError} severity="error" sx={{ width: '100%' }}>
        {error}
      </Alert>
    </Snackbar>
  )
}
