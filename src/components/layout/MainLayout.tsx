import { ReactNode } from 'react'
import { Box, AppBar, Toolbar, Typography, Drawer } from '@mui/material'
import FileDropzone from '../ui/FileDropzone'
import ViewerControls from '../ui/ViewerControls'
import ScaleIndicator from '../canvas/ScaleIndicator'

interface MainLayoutProps {
  children: ReactNode
}

const DRAWER_WIDTH = 320

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <Box sx={{ display: 'flex', height: '100vh', position: 'relative' }}>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Point Cloud Viewer
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: DRAWER_WIDTH, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto', p: 2 }}>
          <FileDropzone />
          <ViewerControls />
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, bgcolor: 'background.default', position: 'relative' }}>
        <Toolbar />
        {children}
        <ScaleIndicator />
      </Box>
    </Box>
  )
}
