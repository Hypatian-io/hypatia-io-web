import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Container, AppBar, Toolbar, Box, CssBaseline, Button, Card, CardContent, Stack, Typography } from "@mui/material";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import CorporateUsers from "./pages/CorporateUsers";
import Notes from "./pages/Notes";
import UserDetails from "./pages/UserDetails";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { AuthProvider } from "./context/AuthContext";
import "./styles/global.css";

const HeroSection: React.FC = () => (
  <Box className="hero-section" sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", py: 10, width: "100%" }}>
    <Container maxWidth="lg" sx={{ textAlign: "center" }}>
      <Typography variant="h2" fontWeight={700} fontFamily="'Poppins', sans-serif" gutterBottom>
        The simplest cloud that scales with you.
      </Typography>
      <Typography variant="h5" color="textSecondary" gutterBottom>
        High-performance, cost-effective cloud solutions for AI, ML, and modern applications.
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, mt: 4 }}>
        <img src="/logo.webp" alt="Hypatian Systems Logo" className="logo" style={{ maxWidth: "400px", height: "auto" }} />
        <img src="/placeholder-image.webp" alt="Cloud Platform UI" className="hero-image" style={{ maxWidth: "400px", height: "auto", borderRadius: "10px" }} />
      </Box>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={4} justifyContent="center">
        <Button variant="contained" color="primary" size="large">
          Sign up with email
        </Button>
        <Button variant="outlined" color="primary" size="large">
          Learn More
        </Button>
      </Stack>
    </Container>
  </Box>
);

const FeaturesSection: React.FC = () => (
  <Container maxWidth="lg" sx={{ mt: 8, textAlign: "center" }}>
    <Typography variant="h4" fontWeight={700} gutterBottom>
      What's new on Hypatian Cloud
    </Typography>
    <Stack direction={{ xs: "column", sm: "row" }} spacing={4} justifyContent="center" mt={3}>
      {["AI Compute Optimization", "Scalable Kubernetes", "Low-Cost Bare Metal"].map((title, index) => (
        <Card elevation={3} sx={{ flex: 1, minWidth: "250px", maxWidth: "320px" }} key={index}>
          <CardContent>
            <Typography variant="h6" fontWeight={700}>{title}</Typography>
            <Typography variant="body1" color="textSecondary" mt={1}>
              Enhancing our AI-driven cloud services with improved scalability and affordability.
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Stack>
  </Container>
);

const App: React.FC = () => {
  return (
    <AuthProvider>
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
          
          <Box component="main" sx={{ mt: 10, width: "100%" }}>
            <Routes>
              <Route path="/" element={
                <>
                  <HeroSection />
                  <FeaturesSection />
                  <Home />
                </>
              } />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/users/:id" element={<UserDetails />} />
              <Route path="/corporate" element={<CorporateUsers />} />
            </Routes>
          </Box>
          <Footer />
        </Router>
      </Box>
    </AuthProvider>
  );
};

export default App;