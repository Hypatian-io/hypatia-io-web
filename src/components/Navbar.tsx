import React from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Button, Stack, Container, Box } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

const Navbar: React.FC = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <Container maxWidth="lg" sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Button 
          component={RouterLink} 
          to="/" 
          className="nav-link"
          sx={{ fontSize: "1.3rem", fontWeight: 700, color: "#213547", fontFamily: "'Poppins', sans-serif" }}
        >
          Hypatian Cloud
        </Button>
      </Box>

      <Stack direction="row" spacing={3} alignItems="center">
        <Button component={RouterLink} to="/" sx={{ fontWeight: 600 }}>Home</Button>
        <Button component={RouterLink} to="/about" sx={{ fontWeight: 600 }}>About</Button>
        <Button component={RouterLink} to="/services" sx={{ fontWeight: 600 }}>Services</Button>
        
        {isAuthenticated ? (
          <>
            {user?.role === 'corporate_user' && (
              <Button component={RouterLink} to="/corporate" sx={{ fontWeight: 600 }}>Manage Users</Button>
            )}
            <Button component={RouterLink} to="/notes" sx={{ fontWeight: 600 }}>My Notes</Button>
            <Button component={RouterLink} to={`/users/${user?.id || 0}`} sx={{ fontWeight: 600 }}>User Details</Button>
            <Button component={RouterLink} to="/profile" sx={{ fontWeight: 600 }}>Profile ({user?.username})</Button>
            <Button onClick={handleLogout} variant="outlined" color="primary" sx={{ fontWeight: 600 }}>Logout</Button>
          </>
        ) : (
          <>
            <Button component={RouterLink} to="/login" sx={{ fontWeight: 600 }}>Login</Button>
            <Button component={RouterLink} to="/register" variant="contained" color="primary" sx={{ fontWeight: 600 }}>Register</Button>
          </>
        )}
      </Stack>
    </Container>
  );
};

export default Navbar;
