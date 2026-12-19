import React, { useState } from "react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useAuth } from "../context/AuthContext";
import logoLight from "../assets/icon_light_transparent.png";
import logoDark from "../assets/icon_dark_transparent.png";
import "../styles/navbar.css";

const NAV_ITEMS = [
  { id: "nav-btn-home", label: "Home", to: "/" },
  { id: "nav-btn-services", label: "Capabilities", to: "/services" },
  { id: "nav-btn-pricing", label: "Pricing", to: "/pricing" },
  { id: "nav-btn-research", label: "Research & Blog", to: "/research" },
  { id: "nav-btn-founder", label: "Founder", to: "/founder" },
  { id: "nav-btn-about", label: "About", to: "/about" },
  { id: "nav-btn-contact", label: "Contact", to: "/contact" },
];

const Navbar: React.FC = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");
  const isMobile = useMediaQuery("(max-width:1050px)");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const logo = prefersDarkMode ? logoDark : logoLight;

  const handleLogout = async () => {
    setDrawerOpen(false);
    await logout();
    navigate("/");
  };

  return (
    <Container
      maxWidth="lg"
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        py: 0.5,
        px: { xs: 1, sm: 2 },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Button
          id="nav-brand-home"
          component={RouterLink}
          to="/"
          className="nav-link"
          sx={{
            fontSize: "1.25rem",
            fontWeight: 700,
            color: "var(--nav-link-color)",
            fontFamily: "'Poppins', sans-serif",
            display: "flex",
            alignItems: "center",
            gap: 1.25,
            textTransform: "none",
            py: 0.5,
            px: 1,
          }}
        >
          <img
            src={logo}
            alt="Hypatian Systems Logo"
            style={{
              height: "44px",
              width: "auto",
              position: "relative",
              top: "-6px",
            }}
          />
          hypatian.io
        </Button>
      </Box>

      {isMobile ? (
        <>
          <IconButton
            id="nav-mobile-menu-btn"
            aria-label="Open navigation menu"
            onClick={() => setDrawerOpen(true)}
            sx={{ color: "var(--nav-link-color)" }}
          >
            <MenuIcon />
          </IconButton>
          <Drawer
            anchor="right"
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            PaperProps={{ sx: { width: 280, p: 2 } }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
              <Typography variant="subtitle1" fontWeight={700}>
                Hypatian Systems
              </Typography>
              <IconButton aria-label="Close navigation menu" onClick={() => setDrawerOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
            <Divider sx={{ mb: 1 }} />
            <List>
              {NAV_ITEMS.map((item) => (
                <ListItemButton
                  key={item.to}
                  component={RouterLink}
                  to={item.to}
                  selected={
                    location.pathname === item.to ||
                    (item.to === "/research" && location.pathname === "/blog") ||
                    (item.to === "/founder" && location.pathname === "/leadership")
                  }
                  onClick={() => setDrawerOpen(false)}
                  sx={{ borderRadius: 1 }}
                >
                  <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600 }} />
                </ListItemButton>
              ))}
            </List>
            <Divider sx={{ my: 1.5 }} />
            <Stack spacing={1.25} px={1}>
              {isAuthenticated ? (
                <>
                  {user?.role === "corporate_user" && (
                    <Button
                      component={RouterLink}
                      to="/corporate"
                      variant="outlined"
                      onClick={() => setDrawerOpen(false)}
                      sx={{ textTransform: "none", fontWeight: 600 }}
                    >
                      Manage Users
                    </Button>
                  )}
                  <Button
                    component={RouterLink}
                    to="/profile"
                    variant="outlined"
                    onClick={() => setDrawerOpen(false)}
                    sx={{ textTransform: "none", fontWeight: 600 }}
                  >
                    Profile ({user?.username})
                  </Button>
                  <Button
                    onClick={handleLogout}
                    variant="contained"
                    color="primary"
                    sx={{ textTransform: "none", fontWeight: 600 }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    component={RouterLink}
                    to="/login"
                    variant="outlined"
                    onClick={() => setDrawerOpen(false)}
                    sx={{ textTransform: "none", fontWeight: 600 }}
                  >
                    Client Login
                  </Button>
                  <Button
                    component={RouterLink}
                    to="/register"
                    variant="contained"
                    color="primary"
                    onClick={() => setDrawerOpen(false)}
                    sx={{ textTransform: "none", fontWeight: 600 }}
                  >
                    Register
                  </Button>
                </>
              )}
            </Stack>
          </Drawer>
        </>
      ) : (
        <Stack direction="row" spacing={0.25} alignItems="center">
          {NAV_ITEMS.map((item) => {
            const isActive =
              location.pathname === item.to ||
              (item.to === "/research" && location.pathname === "/blog");
            return (
              <Button
                key={item.to}
                id={item.id}
                component={RouterLink}
                to={item.to}
                className={`nav-link${isActive ? " nav-link-active" : ""}`}
                sx={{ fontWeight: 600, whiteSpace: "nowrap" }}
              >
                {item.label}
              </Button>
            );
          })}

          <Divider orientation="vertical" flexItem sx={{ mx: 0.75, my: 1 }} />

          {isAuthenticated ? (
            <>
              {user?.role === "corporate_user" && (
                <Button
                  id="nav-btn-corporate"
                  component={RouterLink}
                  to="/corporate"
                  className="nav-link"
                  sx={{ fontWeight: 600, whiteSpace: "nowrap" }}
                >
                  Manage Users
                </Button>
              )}
              <Button
                id="nav-btn-profile"
                component={RouterLink}
                to="/profile"
                className="nav-link"
                sx={{ fontWeight: 600, whiteSpace: "nowrap" }}
              >
                Profile ({user?.username})
              </Button>
              <Button
                id="nav-btn-logout"
                onClick={handleLogout}
                variant="outlined"
                color="primary"
                size="small"
                sx={{ fontWeight: 600, ml: 0.75, textTransform: "none" }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                id="nav-btn-login"
                component={RouterLink}
                to="/login"
                className="nav-link"
                sx={{ fontWeight: 600 }}
              >
                Login
              </Button>
              <Button
                id="nav-btn-register"
                component={RouterLink}
                to="/register"
                variant="contained"
                color="primary"
                size="small"
                sx={{ fontWeight: 600, ml: 0.75, textTransform: "none", px: 2 }}
              >
                Register
              </Button>
            </>
          )}
        </Stack>
      )}
    </Container>
  );
};

export default Navbar;
