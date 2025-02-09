import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Button, Stack, Container } from "@mui/material";
import "../styles/navbar.css";

const Navbar: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 2 }}>
      <Stack direction="row" spacing={6} alignItems="center">
        <Button 
          component={RouterLink} 
          to="/" 
          className="nav-link"
          sx={{ fontSize: "1.3rem", fontWeight: 700, color: "#213547", fontFamily: "'Poppins', sans-serif" }}
        >
          Home
        </Button>
        <Button 
          component={RouterLink} 
          to="/about" 
          className="nav-link"
          sx={{ fontSize: "1.3rem", fontWeight: 700, color: "#213547", fontFamily: "'Poppins', sans-serif" }}
        >
          About
        </Button>
        <Button 
          component={RouterLink} 
          to="/services" 
          className="nav-link"
          sx={{ fontSize: "1.3rem", fontWeight: 700, color: "#213547", fontFamily: "'Poppins', sans-serif" }}
        >
          Services
        </Button>
      </Stack>
    </Container>
  );
};

export default Navbar;
