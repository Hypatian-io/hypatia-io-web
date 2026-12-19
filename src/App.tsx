import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Box, CssBaseline } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Pricing from "./pages/Pricing";
import Research from "./pages/Research";
import Founder from "./pages/Founder";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import CorporateUsers from "./pages/CorporateUsers";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { AuthProvider } from "./context/AuthContext";
import "./styles/global.css";

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent: React.FC = () => {
  return (
    <Box
      className="app-container"
      sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", width: "100%" }}
    >
      <CssBaseline />
      <Router>
        <ScrollToTop />
        <AppBar position="fixed" color="default" elevation={2}>
          <Toolbar disableGutters sx={{ width: "100%" }}>
            <Navbar />
          </Toolbar>
        </AppBar>

        <Box component="main" sx={{ mt: "64px", width: "100%", flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/research" element={<Research />} />
            <Route path="/blog" element={<Research />} />
            <Route path="/founder" element={<Founder />} />
            <Route path="/leadership" element={<Founder />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/corporate" element={<CorporateUsers />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
          </Routes>
        </Box>
        <Footer />
      </Router>
    </Box>
  );
};

const App: React.FC = () => {
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode: prefersDarkMode ? "dark" : "light",
          primary: {
            main: prefersDarkMode ? "#93d1ed" : "#0a335c",
          },
          secondary: {
            main: "#0b4f8c",
          },
          background: {
            default: prefersDarkMode ? "#061325" : "#f4f8fc",
            paper: prefersDarkMode ? "#0c2038" : "#ffffff",
          },
          text: {
            primary: prefersDarkMode ? "#f1f5f9" : "#0a335c",
            secondary: prefersDarkMode ? "#94a3b8" : "#475569",
          },
        },
        typography: {
          fontFamily: "'Poppins', sans-serif",
        },
        components: {
          MuiAppBar: {
            styleOverrides: {
              root: {
                backgroundColor: prefersDarkMode ? "#082341" : "#ffffff",
                color: prefersDarkMode ? "#ffffff" : "#0a335c",
              },
            },
          },
          MuiButton: {
            styleOverrides: {
              root: {
                borderRadius: "8px",
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: "12px",
              },
            },
          },
        },
      }),
    [prefersDarkMode]
  );

  return (
    <AuthProvider>
      <ThemeProvider theme={theme}>
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  );
};

export default App;
