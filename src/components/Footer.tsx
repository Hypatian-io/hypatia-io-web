import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Divider, Grid2 as Grid, Link, Stack, Typography } from "@mui/material";
import crestDark from "../assets/hypatian_crest_dark.png";
import { BLOG_URL, BROCHURE_PDF_URL, CONTACT_EMAIL, GITHUB_ORG_URL } from "../data/securityData";

const Footer: React.FC = () => {
  return (
    <Box component="footer" className="footer" sx={{ py: 5 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="flex-start">
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack direction="row" spacing={2} alignItems="center" mb={1.5}>
              <img
                src={crestDark}
                alt="Hypatian Systems"
                style={{ height: 52, width: "auto" }}
              />
              <Box>
                <Typography variant="subtitle1" fontWeight={700} sx={{ color: "#ffffff" }}>
                  Hypatian Systems LLC
                </Typography>
                <Typography variant="caption" sx={{ color: "#93d1ed" }}>
                  Cyber Defense &bull; Penetration Testing &bull; Security Audits &bull; Forensics
                </Typography>
              </Box>
            </Stack>
            <Typography variant="body2" sx={{ color: "#cbd5e1", maxWidth: 420, lineHeight: 1.6 }}>
              Practitioner-led cybersecurity engineering delivering fixed-scope application security
              audits, live staging penetration tests, cloud-native defense stacks, and incident
              response forensics.
            </Typography>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2.5 }}>
            <Typography variant="subtitle2" fontWeight={700} sx={{ color: "#ffffff", mb: 1.25 }}>
              Capabilities
            </Typography>
            <Stack spacing={0.85}>
              <Link component={RouterLink} to="/services" underline="hover" sx={{ color: "#cbd5e1", fontSize: "0.875rem" }}>
                Security Capabilities
              </Link>
              <Link component={RouterLink} to="/pricing" underline="hover" sx={{ color: "#cbd5e1", fontSize: "0.875rem" }}>
                Pentest Pricing
              </Link>
              <Link href={BROCHURE_PDF_URL} target="_blank" rel="noopener noreferrer" underline="hover" sx={{ color: "#cbd5e1", fontSize: "0.875rem" }}>
                Pricing Brochure (PDF)
              </Link>
              <Link component={RouterLink} to="/founder" underline="hover" sx={{ color: "#cbd5e1", fontSize: "0.875rem" }}>
                Lead Security Architect / Founder
              </Link>
              <Link component={RouterLink} to="/about" underline="hover" sx={{ color: "#cbd5e1", fontSize: "0.875rem" }}>
                About Hypatian
              </Link>
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <Typography variant="subtitle2" fontWeight={700} sx={{ color: "#ffffff", mb: 1.25 }}>
              Research &amp; Portal
            </Typography>
            <Stack spacing={0.85}>
              <Link component={RouterLink} to="/research" underline="hover" sx={{ color: "#cbd5e1", fontSize: "0.875rem" }}>
                Research &amp; Publications
              </Link>
              <Link href={BLOG_URL} target="_blank" rel="noopener noreferrer" underline="hover" sx={{ color: "#cbd5e1", fontSize: "0.875rem" }}>
                blog.hypatian.io
              </Link>
              <Link href={GITHUB_ORG_URL} target="_blank" rel="noopener noreferrer" underline="hover" sx={{ color: "#cbd5e1", fontSize: "0.875rem" }}>
                GitHub (Hypatian-io)
              </Link>
              <Link component={RouterLink} to="/login" underline="hover" sx={{ color: "#cbd5e1", fontSize: "0.875rem" }}>
                Client Portal Login
              </Link>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 4, md: 2.5 }}>
            <Typography variant="subtitle2" fontWeight={700} sx={{ color: "#ffffff", mb: 1.25 }}>
              Direct Contact
            </Typography>
            <Stack spacing={0.85}>
              <Link
                href={`mailto:${CONTACT_EMAIL}`}
                underline="hover"
                sx={{ color: "#93d1ed", fontWeight: 600, fontSize: "0.9rem" }}
              >
                {CONTACT_EMAIL}
              </Link>
              <Link component={RouterLink} to="/contact" underline="hover" sx={{ color: "#cbd5e1", fontSize: "0.875rem" }}>
                Request a Custom Quote
              </Link>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: "rgba(147, 209, 237, 0.2)" }} />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={1}
        >
          <Typography variant="caption" sx={{ color: "#94a3b8" }}>
            &copy; {new Date().getFullYear()} Hypatian Systems LLC. All rights reserved.
          </Typography>
          <Typography variant="caption" sx={{ color: "#94a3b8" }}>
            www.hypatian.io &bull; {CONTACT_EMAIL}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
