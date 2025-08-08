import React from 'react';
import { AppBar, Toolbar, Typography, CssBaseline, Box, Drawer, List, ListItem, ListItemIcon, ListItemText, Divider, useTheme, ThemeProvider, createTheme, Container } from '@mui/material';
import { Dashboard, People, Email, AccountTree, Assignment, Campaign, Menu as MenuIcon } from '@mui/icons-material';
import { teal, blue } from '@mui/material/colors';
import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import DonorDashboard from './sections/DonorDashboard';

const drawerWidth = 260;

const theme = createTheme({
  palette: {
    primary: {
      main: blue[800],
    },
    secondary: {
      main: teal[400],
    },
    background: {
      default: '#f4fafd',
    },
  },
  typography: {
    fontFamily: 'Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif',
  },
});

const navItems = [
  { text: 'Donor Dashboard', icon: <Dashboard /> },
  { text: 'Donor Database', icon: <People /> },
  { text: 'Automated Thank-You System', icon: <Email /> },
  { text: 'Major Donor Pipeline', icon: <AccountTree /> },
  { text: 'Grant Integration', icon: <Assignment /> },
  { text: 'Fundraising Campaigns', icon: <Campaign /> },
];

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, background: `linear-gradient(90deg, ${blue[800]}, ${teal[400]})` }}>
          <Toolbar>
            <MenuIcon sx={{ mr: 2 }} />
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h5" component="div" sx={{ fontWeight: 700, letterSpacing: 1 }}>
                ReSpawn Foundation
              </Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 400, color: '#e0f7fa' }}>
                A Leading Alliance for Adaptive Gaming
              </Typography>
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 400, color: '#e0f7fa', display: { xs: 'none', md: 'block' } }}>
              ReSpawn Donor Hub
            </Typography>
          </Toolbar>
        </AppBar>
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box', background: blue[50] },
            display: { xs: 'none', md: 'block' },
          }}
        >
          <Toolbar />
          <Box sx={{ overflow: 'auto' }}>
            <List>
              {navItems.map((item, idx) => (
                <ListItem button key={item.text}>
                  <ListItemIcon sx={{ color: blue[800] }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItem>
              ))}
            </List>
            <Divider />
          </Box>
        </Drawer>
        <Box component="main" sx={{ flexGrow: 1, p: 3, ml: { md: `${drawerWidth}px` }, mt: 8 }}>
          <Container maxWidth="xl">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DonorDashboard />} />
              {/* TODO: Add routes for other sections */}
            </Routes>
          </Container>
        </Box>
        <Box component="footer" sx={{ py: 2, px: 2, background: `linear-gradient(90deg, ${blue[800]}, ${teal[400]})`, color: '#fff', textAlign: 'center', mt: 'auto' }}>
          Powered by ReSpawn Foundation | Built by AIssistVA
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
