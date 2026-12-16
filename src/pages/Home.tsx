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
import SecurityIcon from "@mui/icons-material/Security";
import BugReportIcon from "@mui/icons-material/BugReport";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import ManageSearchIcon from "@mui/icons-material/ManageSearch";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import crestDark from "../assets/hypatian_crest_dark.png";
import PentestPricingSection from "../components/PentestPricingSection";
import EmbeddedBlogSection from "../components/EmbeddedBlogSection";
import { BLOG_URL, CAPABILITIES, CONTACT_EMAIL } from "../data/securityData";

const CAPABILITY_ICONS: Record<string, React.ReactNode> = {
  "cyber-defense": <SecurityIcon fontSize="medium" />,
  "penetration-testing": <BugReportIcon fontSize="medium" />,
  "security-audits": <FactCheckIcon fontSize="medium" />,
  "incident-response": <ManageSearchIcon fontSize="medium" />,
};

const Home: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const borderColor = isDark ? "#1c3a5c" : "#d8e5f1";

  return (
    <Box sx={{ width: "100%" }}>
      {/* Navy Brand Hero */}
      <Box className="hero-section" sx={{ py: { xs: 7, md: 10 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={5} alignItems="center">
            <Grid size={{ xs: 12, md: 8 }}>
              <Typography
                variant="overline"
                sx={{
                  color: "#93d1ed",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  display: "block",
                  mb: 1,
                }}
              >
                HYPATIAN SYSTEMS LLC &bull; CYBERSECURITY CAPABILITIES
              </Typography>
              <Typography
                component="h1"
                variant="h2"
                fontWeight={700}
                sx={{
                  color: "#ffffff",
                  fontSize: { xs: "2.1rem", sm: "2.75rem", md: "3.25rem" },
                  lineHeight: 1.15,
                  mb: 2.5,
                }}
              >
                Cyber Defense, Penetration Testing &amp; Incident Forensics.
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  color: "#dbeafe",
                  fontWeight: 400,
                  lineHeight: 1.6,
                  maxWidth: "700px",
                  mb: 4,
                  fontSize: { xs: "1rem", md: "1.125rem" },
                }}
              >
                White-box SAST, live staging DAST, cloud-native Coraza WAF &amp; OpenSearch SIEM
                defense, and forensic incident response — delivered with reproducible PoCs and
                code-level remediation patches.
              </Typography>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  id="hero-btn-pricing"
                  component={RouterLink}
                  to="/pricing"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    bgcolor: "#93d1ed",
                    color: "#061b33",
                    fontWeight: 700,
                    textTransform: "none",
                    px: 3.5,
                    py: 1.35,
                    "&:hover": { bgcolor: "#b4dff3" },
                  }}
                >
                  View Pentest Pricing
                </Button>
                <Button
                  id="hero-btn-contact"
                  component={RouterLink}
                  to="/contact"
                  variant="outlined"
                  size="large"
                  startIcon={<MailOutlineIcon />}
                  sx={{
                    borderColor: "#93d1ed",
                    color: "#ffffff",
                    fontWeight: 600,
                    textTransform: "none",
                    px: 3.5,
                    py: 1.35,
                    "&:hover": {
                      borderColor: "#ffffff",
                      bgcolor: "rgba(147, 209, 237, 0.12)",
                    },
                  }}
                >
                  Request Custom Quote
                </Button>
                <Button
                  id="hero-btn-research"
                  component={RouterLink}
                  to="/research"
                  variant="text"
                  size="large"
                  sx={{
                    color: "#93d1ed",
                    fontWeight: 600,
                    textTransform: "none",
                    px: 2,
                    "&:hover": { bgcolor: "rgba(147, 209, 237, 0.1)" },
                  }}
                >
                  Research &amp; Blog
                </Button>
              </Stack>
            </Grid>

            <Grid
              size={{ xs: 12, md: 4 }}
              sx={{ display: "flex", justifyContent: { xs: "center", md: "flex-end" } }}
            >
              <img
                src={crestDark}
                alt="Hypatian Systems Crest"
                style={{
                  width: "100%",
                  maxWidth: "290px",
                  height: "auto",
                  aspectRatio: "720 / 641",
                  objectFit: "contain",
                }}
              />
            </Grid>
          </Grid>

          {/* Compact Technical Highlights Strip */}
          <Grid container spacing={2} mt={5}>
            {[
              { label: "Fixed-Scope Pentests", value: "$1,500 – $14k+" },
              { label: "Methodology", value: "White-Box SAST + Live DAST" },
              { label: "Cyber Defense Stack", value: "Coraza v3 WAF + OpenSearch SIEM" },
              { label: "Report Delivery", value: "Markdown + AES-256 PDF" },
            ].map((stat, idx) => (
              <Grid key={idx} size={{ xs: 12, sm: 6, md: 3 }}>
                <Box
                  sx={{
                    px: 2.25,
                    py: 1.75,
                    borderRadius: 2,
                    bgcolor: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(147, 209, 237, 0.25)",
                  }}
                >
                  <Typography variant="caption" sx={{ color: "#93d1ed", fontWeight: 600 }}>
                    {stat.label}
                  </Typography>
                  <Typography variant="subtitle1" fontWeight={700} sx={{ color: "#ffffff", mt: 0.25 }}>
                    {stat.value}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Core Capabilities Section */}
      <Box component="section" sx={{ py: { xs: 6, md: 8 }, width: "100%" }}>
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", md: "flex-end" }}
            spacing={2}
            mb={4}
          >
            <Box>
              <Typography
                variant="overline"
                sx={{
                  color: isDark ? "#93d1ed" : "#0b4f8c",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                }}
              >
                CORE PRACTICE AREAS
              </Typography>
              <Typography component="h2" variant="h4" fontWeight={700} sx={{ mt: 0.5 }}>
                Cybersecurity Capabilities
              </Typography>
            </Box>
            <Button
              component={RouterLink}
              to="/services"
              endIcon={<ArrowForwardIcon />}
              sx={{ textTransform: "none", fontWeight: 600 }}
            >
              Full Capability Breakdown
            </Button>
          </Stack>

          <Grid container spacing={3} alignItems="stretch">
            {CAPABILITIES.map((cap) => (
              <Grid key={cap.id} size={{ xs: 12, md: 6 }} sx={{ display: "flex" }}>
                <Card
                  elevation={1}
                  sx={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    border: `1px solid ${borderColor}`,
                    bgcolor: "background.paper",
                  }}
                >
                  <CardContent sx={{ p: 3.5, display: "flex", flexDirection: "column", flexGrow: 1 }}>
                    <Stack direction="row" spacing={1.75} alignItems="center" mb={1.5}>
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: 2,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: isDark ? "rgba(147, 209, 237, 0.14)" : "#e8f3fb",
                          color: isDark ? "#93d1ed" : "#0a335c",
                          flexShrink: 0,
                        }}
                      >
                        {CAPABILITY_ICONS[cap.id]}
                      </Box>
                      <Typography component="h3" variant="h6" fontWeight={700}>
                        {cap.title}
                      </Typography>
                    </Stack>

                    <Typography variant="body2" sx={{ color: "text.secondary", mb: 2, lineHeight: 1.6 }}>
                      {cap.summary}
                    </Typography>

                    <Stack spacing={1} sx={{ flexGrow: 1, mb: 2.5 }}>
                      {cap.bullets.map((bullet, idx) => (
                        <Stack key={idx} direction="row" spacing={1} alignItems="flex-start">
                          <CheckCircleOutlineIcon
                            sx={{
                              fontSize: 17,
                              mt: "3px",
                              color: isDark ? "#93d1ed" : "#0b4f8c",
                              flexShrink: 0,
                            }}
                          />
                          <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                            {bullet}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>

                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      pt={2}
                      sx={{ borderTop: `1px solid ${borderColor}` }}
                    >
                      <Typography variant="caption" fontWeight={600} sx={{ color: "text.secondary" }}>
                        {cap.pricingNote}
                      </Typography>
                      <Button
                        component={RouterLink}
                        to={cap.pricingLink}
                        size="small"
                        endIcon={<ArrowForwardIcon />}
                        sx={{ textTransform: "none", fontWeight: 600 }}
                      >
                        {cap.pricingLink === "/pricing" ? "See Pricing" : "Get Quote"}
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Pentest & Audit Pricing Section (Brochure Spec) */}
      <Box
        sx={{
          bgcolor: isDark ? "rgba(10, 51, 92, 0.25)" : "#ffffff",
          borderTop: `1px solid ${borderColor}`,
          borderBottom: `1px solid ${borderColor}`,
        }}
      >
        <PentestPricingSection />
      </Box>

      {/* Embedded Research & Blog Showcase (Coraza WAF + OpenSearch SIEM) */}
      <EmbeddedBlogSection compact />

      {/* Direct Contact CTA */}
      <Box component="section" sx={{ pb: { xs: 6, md: 7 }, width: "100%" }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              p: { xs: 3.5, md: 5 },
              borderRadius: 3,
              background: "linear-gradient(135deg, #0a335c 0%, #061b33 100%)",
              color: "#ffffff",
              border: "1px solid rgba(147, 209, 237, 0.3)",
            }}
          >
            <Grid container spacing={3} alignItems="center">
              <Grid size={{ xs: 12, md: 8 }}>
                <Typography
                  variant="overline"
                  sx={{ color: "#93d1ed", fontWeight: 700, letterSpacing: "0.08em" }}
                >
                  CUSTOM ENGAGEMENTS &amp; RESEARCH
                </Typography>
                <Typography component="h2" variant="h4" fontWeight={700} sx={{ mt: 0.5, mb: 1.5 }}>
                  Need Cyber Defense, Incident Response, or a Custom Scope?
                </Typography>
                <Typography variant="body1" sx={{ color: "#dbeafe", lineHeight: 1.65 }}>
                  For engagements outside standard fixed-scope penetration testing — including
                  Coraza WAF &amp; OpenSearch SIEM engineering, Kubernetes hardening, incident
                  response, and computer forensics — email{" "}
                  <Box
                    component="a"
                    href={`mailto:${CONTACT_EMAIL}`}
                    sx={{ color: "#93d1ed", fontWeight: 700, textDecoration: "underline" }}
                  >
                    {CONTACT_EMAIL}
                  </Box>{" "}
                  directly for a tailored quote.
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  <Button
                    id="home-cta-contact"
                    component={RouterLink}
                    to="/contact"
                    variant="contained"
                    size="large"
                    startIcon={<MailOutlineIcon />}
                    sx={{
                      bgcolor: "#93d1ed",
                      color: "#061b33",
                      fontWeight: 700,
                      textTransform: "none",
                      "&:hover": { bgcolor: "#b4dff3" },
                    }}
                  >
                    Contact saad@hypatian.io
                  </Button>
                  <Button
                    component="a"
                    href={BLOG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    size="large"
                    sx={{
                      borderColor: "rgba(147, 209, 237, 0.6)",
                      color: "#ffffff",
                      fontWeight: 600,
                      textTransform: "none",
                      "&:hover": {
                        borderColor: "#93d1ed",
                        bgcolor: "rgba(147, 209, 237, 0.12)",
                      },
                    }}
                  >
                    Visit blog.hypatian.io
                  </Button>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
