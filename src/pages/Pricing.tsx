import React from "react";
import {
  Box,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useTheme,
} from "@mui/material";
import PentestPricingSection from "../components/PentestPricingSection";
import { CONTACT_EMAIL, PENTEST_METHODOLOGY_SUBHEADING } from "../data/securityData";

const SIZING_ROWS = [
  {
    tier: "Seed / MVP",
    price: "$1,500 fixed",
    timeline: "3–5 business days",
    loc: "Up to 15k LOC",
    routes: "Up to 75 routes",
    roles: "Up to 3 roles",
  },
  {
    tier: "Early Startup",
    price: "$2,500 fixed",
    timeline: "1–2 weeks",
    loc: "15k–50k LOC",
    routes: "75–400 routes + WS",
    roles: "Up to 6 roles",
  },
  {
    tier: "Growth / Scale",
    price: "$7,500 fixed",
    timeline: "2–3 weeks",
    loc: "50k–150k LOC",
    routes: "400–1,000 routes + WS",
    roles: "6+ roles & tenant ACLs",
  },
  {
    tier: "Enterprise",
    price: "$14k+ custom",
    timeline: "3–5 weeks",
    loc: "150k+ LOC",
    routes: "1,000+ routes & services",
    roles: "Custom RBAC & multi-tenant",
  },
];

const Pricing: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const borderColor = isDark ? "#1c3a5c" : "#d8e5f1";

  return (
    <Box sx={{ width: "100%" }}>
      <Box className="hero-section" sx={{ py: { xs: 6, md: 7 } }}>
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{ color: "#93d1ed", fontWeight: 700, letterSpacing: "0.08em" }}
          >
            TRANSPARENT FIXED-SCOPE PRICING
          </Typography>
          <Typography component="h1" variant="h3" fontWeight={700} sx={{ color: "#ffffff", mt: 0.5 }}>
            Penetration Testing &amp; Security Audit Pricing
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#dbeafe", mt: 1.5, maxWidth: "780px", lineHeight: 1.65 }}
          >
            {PENTEST_METHODOLOGY_SUBHEADING}. Every tier includes isolated containerized staging,
            reproducible PoCs, targeted code fixes, encrypted PDF + Markdown delivery, a 60-minute
            live readout, and 2 free fix re-tests.
          </Typography>
        </Container>
      </Box>

      <PentestPricingSection compactHeading />

      {/* Scope Sizing Comparison Table */}
      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Typography component="h2" variant="h5" fontWeight={700} mb={1}>
          Scope Sizing Matrix
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 2.5 }}>
          Unsure which tier fits your stack, or need a quote for Cyber Defense, Incident Response,
          or Forensics? Email{" "}
          <Box
            component="a"
            href={`mailto:${CONTACT_EMAIL}`}
            sx={{ color: isDark ? "#93d1ed" : "#0a335c", fontWeight: 700 }}
          >
            {CONTACT_EMAIL}
          </Box>{" "}
          with your repository metrics or scope details.
        </Typography>

        <TableContainer
          component={Paper}
          elevation={0}
          sx={{ border: `1px solid ${borderColor}`, borderRadius: 2 }}
        >
          <Table size="medium" aria-label="Penetration testing scope sizing matrix">
            <TableHead>
              <TableRow sx={{ bgcolor: isDark ? "rgba(147, 209, 237, 0.08)" : "#f4f8fc" }}>
                <TableCell sx={{ fontWeight: 700 }}>Tier</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Price</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Timeline</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Backend LOC</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>API &amp; WS Surface</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>User Roles / ACLs</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {SIZING_ROWS.map((row) => (
                <TableRow key={row.tier} hover>
                  <TableCell sx={{ fontWeight: 700 }}>{row.tier}</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{row.price}</TableCell>
                  <TableCell>{row.timeline}</TableCell>
                  <TableCell>{row.loc}</TableCell>
                  <TableCell>{row.routes}</TableCell>
                  <TableCell>{row.roles}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </Box>
  );
};

export default Pricing;
