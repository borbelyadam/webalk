import React, { useState } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Tabs,
  Tab,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from "@mui/material";
import { Hotel, MeetingRoom, CalendarMonth } from "@mui/icons-material";
import HotelsPage from "./pages/HotelsPage.jsx";
import RoomsPage from "./pages/RoomsPage.jsx";
import BookingsPage from "./pages/BookingsPage.jsx";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
    background: {
      default: "#f5f5f5",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const getTabValue = () => {
    if (location.pathname === "/") return 0;
    if (location.pathname === "/rooms") return 1;
    if (location.pathname === "/bookings") return 2;
    return 0;
  };

  const handleTabChange = (event, newValue) => {
    if (newValue === 0) navigate("/");
    if (newValue === 1) navigate("/rooms");
    if (newValue === 2) navigate("/bookings");
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        <AppBar position="static" elevation={2}>
          <Toolbar>
            <Hotel sx={{ mr: 2 }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Hotel Booking System
            </Typography>
          </Toolbar>
          <Tabs
            value={getTabValue()}
            onChange={handleTabChange}
            textColor="inherit"
            indicatorColor="secondary"
            sx={{ bgcolor: "primary.dark" }}
          >
            <Tab icon={<Hotel />} label="Hotels" iconPosition="start" />
            <Tab icon={<MeetingRoom />} label="Rooms" iconPosition="start" />
            <Tab
              icon={<CalendarMonth />}
              label="Bookings"
              iconPosition="start"
            />
          </Tabs>
        </AppBar>
        <Container maxWidth="xl" sx={{ mt: 4, mb: 4, flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<HotelsPage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/bookings" element={<BookingsPage />} />
          </Routes>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
