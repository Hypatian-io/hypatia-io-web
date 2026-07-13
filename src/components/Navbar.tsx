import React from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Button, Stack, Container, Box } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useAuth } from "../context/AuthContext";
import logoLight from "../assets/icon_light_transparent.png";
import logoDark from "../assets/icon_dark_transparent.png";
import "../styles/navbar.css";

const Navbar: React.FC = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");
  const logo = prefersDarkMode ? logoDark : logoLight;

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <Container maxWidth="lg" sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 0.5 }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Button 
          id="nav-brand-home"
          component={RouterLink} 
          to="/" 
          className="nav-link"
          sx={{ 
            fontSize: "1.35rem", 
            fontWeight: 700, 
            color: "var(--nav-link-color)", 
            fontFamily: "'Poppins', sans-serif",
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            textTransform: "none",
            py: 0.5
          }}
        >
          <img 
            src={logo} 
            alt="Hypatian Logo" 
            style={{ 
              height: "52px", 
              width: "auto", 
              position: "relative",
              top: "-11px",
              left: "4px"
            }} 
          />
          hypatian.io
        </Button>
      </Box>

      <Stack direction="row" spacing={1} alignItems="center">
        <Button id="nav-btn-home" component={RouterLink} to="/" className="nav-link" sx={{ fontWeight: 600 }}>Home</Button>
        <Button id="nav-btn-about" component={RouterLink} to="/about" className="nav-link" sx={{ fontWeight: 600 }}>About</Button>
        <Button id="nav-btn-services" component={RouterLink} to="/services" className="nav-link" sx={{ fontWeight: 600 }}>Services</Button>
        
        {isAuthenticated ? (
          <>
            {user?.role === 'corporate_user' && (
              <Button id="nav-btn-corporate" component={RouterLink} to="/corporate" className="nav-link" sx={{ fontWeight: 600 }}>Manage Users</Button>
            )}
            <Button id="nav-btn-notes" component={RouterLink} to="/notes" className="nav-link" sx={{ fontWeight: 600 }}>My Notes</Button>
            <Button id="nav-btn-user-details" component={RouterLink} to={`/users/${user?.id || 0}`} className="nav-link" sx={{ fontWeight: 600 }}>User Details</Button>
            <Button id="nav-btn-profile" component={RouterLink} to="/profile" className="nav-link" sx={{ fontWeight: 600 }}>Profile ({user?.username})</Button>
            <Button id="nav-btn-logout" onClick={handleLogout} variant="outlined" color="primary" sx={{ fontWeight: 600, ml: 1, textTransform: "none" }}>Logout</Button>
          </>
        ) : (
          <>
            <Button id="nav-btn-login" component={RouterLink} to="/login" className="nav-link" sx={{ fontWeight: 600 }}>Login</Button>
            <Button id="nav-btn-register" component={RouterLink} to="/register" variant="contained" color="primary" sx={{ fontWeight: 600, ml: 1, textTransform: "none" }}>Register</Button>
          </>
        )}
      </Stack>
    </Container>
  );
};

export default Navbar;
