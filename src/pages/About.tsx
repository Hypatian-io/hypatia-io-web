import React from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid2 as Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import crestDark from "../assets/hypatian_crest_dark.png";
import { BLOG_URL, CONTACT_EMAIL, GITHUB_ORG_URL, WAF_REPO_URL } from "../data/securityData";

const PRINCIPLES = [
  {
    title: "Proof Over Speculation",
    detail:
      "Every finding is backed by exact file/line citations and reproducible HTTP, curl, or WebSocket proof-of-concept steps validated against live isolated staging.",
  },
  {
    title: "Exhaustive STRIDE Coverage",
    detail:
      "We do not cap reports at surface-level checklists. Full-codebase reviews systematically examine Spoofing, Tampering, Repudiation, Information Disclosure, DoS, and Elevation of Privilege.",
  },
  {
    title: "Production-Tested Defense",
    detail:
      "Our defensive architectures — Coraza v3 Go WAFs, OpenSearch Security Analytics, Fluent Bit telemetry, and automated IP quarantine — run in our own Kubernetes clusters and are published openly.",
  },
  {
    title: "Remediation Through Verification",
    detail:
      "Security reports only help when bugs close. Every pentest includes targeted code patches, a 60-minute technical readout, and 2 free patched-commit re-tests.",
  },
];

const About: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const borderColor = isDark ? "#1c3a5c" : "#d8e5f1";

  return (
    <Box sx={{ width: "100%" }}>
      <Box className="hero-section" sx={{ py: { xs: 6, md: 7 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 8 }}>
              <Typography
                variant="overline"
                sx={{ color: "#93d1ed", fontWeight: 700, letterSpacing: "0.08em" }}
              >
                ABOUT HYPATIAN SYSTEMS LLC
              </Typography>
              <Typography component="h1" variant="h3" fontWeight={700} sx={{ color: "#ffffff", mt: 0.5 }}>
                Engineering-First Cybersecurity.
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "#dbeafe", mt: 1.5, maxWidth: "740px", lineHeight: 1.7 }}
              >
                Hypatian Systems LLC is an independent cybersecurity capabilities provider founded
                by{" "}
                <Box
                  component={RouterLink}
                  to="/founder"
                  sx={{ color: "#93d1ed", fontWeight: 700, textDecoration: "underline" }}
                >
                  Saad Rana
                </Box>
                . We combine deep application and infrastructure engineering with offensive testing,
                cloud-native cyber defense, and forensic incident response.
              </Typography>
              <Button
                component={RouterLink}
                to="/founder"
                variant="outlined"
                size="small"
                sx={{
                  mt: 2.5,
                  borderColor: "#93d1ed",
                  color: "#ffffff",
                  fontWeight: 600,
                  textTransform: "none",
                  "&:hover": {
                    borderColor: "#ffffff",
                    bgcolor: "rgba(147, 209, 237, 0.12)",
                  },
                }}
              >
                View Lead Security Architect / Founder Profile &rarr;
              </Button>
            </Grid>
            <Grid
              size={{ xs: 12, md: 4 }}
              sx={{ display: "flex", justifyContent: { xs: "center", md: "flex-end" } }}
            >
              <img
                src={crestDark}
                alt="Hypatian Systems Crest"
                style={{ width: "100%", maxWidth: "220px", height: "auto" }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        <Typography component="h2" variant="h4" fontWeight={700} mb={3}>
          How We Work
        </Typography>

        <Grid container spacing={3} mb={6}>
          {PRINCIPLES.map((item, idx) => (
            <Grid key={idx} size={{ xs: 12, md: 6 }} sx={{ display: "flex" }}>
              <Card
                elevation={0}
                sx={{
                  width: "100%",
                  border: `1px solid ${borderColor}`,
                  bgcolor: "background.paper",
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography component="h3" variant="h6" fontWeight={700} gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65 }}>
                    {item.detail}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Open-Source Research & Publications */}
        <Card
          elevation={0}
          sx={{
            border: `1px solid ${borderColor}`,
            bgcolor: isDark ? "rgba(147, 209, 237, 0.06)" : "#f4f8fc",
            p: { xs: 3, md: 4 },
          }}
        >
          <Typography
            variant="overline"
            sx={{ color: isDark ? "#93d1ed" : "#0b4f8c", fontWeight: 700, letterSpacing: "0.08em" }}
          >
            HYPATIAN SYSTEMS RESEARCH
          </Typography>
          <Typography component="h2" variant="h5" fontWeight={700} sx={{ mt: 0.5, mb: 1.5 }}>
            Published Defense Architectures &amp; Open-Source Reference Stacks
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", maxWidth: "820px", lineHeight: 1.7, mb: 3 }}>
            We document our production security architectures openly — including embedding Coraza
            WAF v3 in Go on Kubernetes, real-time OpenSearch Security Analytics &amp; GeoIP threat
            correlation, path-aware rate limiting without false-positive lockouts, and automated
            attacker IP quarantine.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} flexWrap="wrap" useFlexGap>
            <Button
              component="a"
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              color="primary"
              endIcon={<OpenInNewIcon />}
              sx={{ textTransform: "none", fontWeight: 600 }}
            >
              Visit blog.hypatian.io
            </Button>
            <Button
              component="a"
              href={WAF_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              endIcon={<OpenInNewIcon />}
              sx={{ textTransform: "none", fontWeight: 600 }}
            >
              Coraza WAF K8s Defense Repo
            </Button>
            <Button
              component="a"
              href={GITHUB_ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              endIcon={<OpenInNewIcon />}
              sx={{ textTransform: "none", fontWeight: 600 }}
            >
              GitHub Organization
            </Button>
            <Button
              component={RouterLink}
              to="/contact"
              variant="outlined"
              startIcon={<MailOutlineIcon />}
              sx={{ textTransform: "none", fontWeight: 600 }}
            >
              Email {CONTACT_EMAIL}
            </Button>
          </Stack>
        </Card>
      </Container>
    </Box>
  );
};

export default About;
