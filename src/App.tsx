import { CssBaseline, ThemeProvider } from '@mui/material'
import MainLayout from './components/layout/MainLayout'
import ViewerCanvas from './components/canvas/ViewerCanvas'
import LoadingOverlay from './components/ui/LoadingOverlay'
import ErrorNotification from './components/ui/ErrorNotification'
import { darkTheme } from './theme'

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <MainLayout>
        <ViewerCanvas />
      </MainLayout>
      <LoadingOverlay />
      <ErrorNotification />
    </ThemeProvider>
  )
}

export default App
