import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Container, AppBar, Toolbar, Box, CssBaseline, Button, Card, CardContent, Stack, Typography } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import About from "./pages/About";
import Services from "./pages/Services";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import CorporateUsers from "./pages/CorporateUsers";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { AuthProvider } from "./context/AuthContext";
import logoLight from "./assets/logo_light_transparent.png";
import logoDark from "./assets/logo_dark_transparent.png";
import systemsArchitecture from "./assets/systems_architecture.jpg";
import "./styles/global.css";

const HeroSection: React.FC = () => {
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");
  const logo = prefersDarkMode ? logoDark : logoLight;

  return (
    <Box className="hero-section" sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", py: 10, width: "100%" }}>
      <Container maxWidth="lg" sx={{ textAlign: "center" }}>
        <Typography component="h1" variant="h2" fontWeight={700} fontFamily="'Poppins', sans-serif" gutterBottom sx={{ fontSize: { xs: "2.5rem", md: "3.75rem" } }}>
          High-Performance Architectures.<br />Engineered for Scale & Security.
        </Typography>
        <Typography variant="h5" sx={{ color: "text.secondary", mb: 4, maxWidth: "850px", mx: "auto", lineHeight: 1.6 }}>
          Consulting services for application development, service oriented architecture scaling, distributed systems security, and analytics engineering.
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, mt: 4, flexDirection: { xs: "column", md: "row" } }}>
          <img src={logo} alt="Hypatian Systems Logo" className="logo" style={{ maxWidth: "350px", height: "auto" }} />
          <img src={systemsArchitecture} alt="Distributed Systems Architecture" className="hero-image" style={{ maxWidth: "420px", height: "auto", borderRadius: "12px", boxShadow: prefersDarkMode ? "0 8px 30px rgba(148, 209, 238, 0.15)" : "0 8px 30px rgba(0,0,0,0.15)" }} />
        </Box>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={5} justifyContent="center">
          <Button id="hero-btn-signup" variant="contained" color="primary" size="large" sx={{ textTransform: "none", px: 4, py: 1.5, fontSize: "1.1rem" }}>
            Get Started
          </Button>
          <Button id="hero-btn-learn-more" variant="outlined" color="primary" size="large" sx={{ textTransform: "none", px: 4, py: 1.5, fontSize: "1.1rem" }}>
            Our Services
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

const FeaturesSection: React.FC = () => (
  <Container maxWidth="lg" sx={{ mt: 8, textAlign: "center" }}>
    <Typography component="h2" variant="h4" fontWeight={700} gutterBottom>
      Our Consulting Expertise
    </Typography>
    <Stack direction={{ xs: "column", sm: "row" }} spacing={4} justifyContent="center" mt={3}>
      {[
        { title: "Application Development", desc: "High-performance, modern software development specializing in web applications and robust APIs." },
        { title: "SOA Scaling & Architecture", desc: "Expert design and optimization of distributed service-oriented architectures to handle massive scale." },
        { title: "Security & Analytics Engineering", desc: "Securing distributed systems and implementing data pipelines for high-integrity analytics." }
      ].map((item, index) => (
        <Card elevation={3} sx={{ flex: 1, minWidth: "250px", maxWidth: "320px" }} key={index}>
          <CardContent>
            <Typography component="h3" variant="h6" fontWeight={700}>{item.title}</Typography>
            <Typography variant="body1" sx={{ color: "text.secondary", mt: 1 }}>
              {item.desc}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Stack>
  </Container>
);

const AppContent: React.FC = () => {
  return (
    <Box className="app-container" sx={{ display: "flex", flexDirection: "column", alignItems: "center", minHeight: "100vh", width: "100%" }}>
      <CssBaseline />
      <Router>
        <AppBar position="fixed" color="default" elevation={2}>
          <Container maxWidth="lg">
            <Toolbar sx={{ display: "flex", justifyContent: "center" }}>
              <Navbar />
            </Toolbar>
          </Container>
        </AppBar>
        
        <Box component="main" sx={{ mt: 10, width: "100%", flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={
              <>
                <HeroSection />
                <FeaturesSection />
              </>
            } />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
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
            main: prefersDarkMode ? "#94d1ee" : "#173458",
          },
          secondary: {
            main: "#0b3e70",
          },
          background: {
            default: prefersDarkMode ? "#061325" : "#f8f9fa",
            paper: prefersDarkMode ? "#0e2238" : "#ffffff",
          },
          text: {
            primary: prefersDarkMode ? "#ffffff" : "#173458",
            secondary: prefersDarkMode ? "#94d1ee" : "#667085",
          },
        },
        typography: {
          fontFamily: "'Poppins', sans-serif",
        },
        components: {
          MuiAppBar: {
            styleOverrides: {
              root: {
                backgroundColor: prefersDarkMode ? "#082a4f" : "#ffffff",
                color: prefersDarkMode ? "#ffffff" : "#173458",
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