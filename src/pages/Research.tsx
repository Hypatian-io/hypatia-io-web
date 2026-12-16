import React from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid2 as Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import EmbeddedBlogSection from "../components/EmbeddedBlogSection";
import {
  BLOG_URL,
  CONTACT_EMAIL,
  GITHUB_ORG_URL,
  UPCOMING_RESEARCH_SERIES,
} from "../data/securityData";

const Research: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const borderColor = isDark ? "#1c3a5c" : "#d8e5f1";
  const surfaceTint = isDark ? "rgba(147, 209, 237, 0.06)" : "#f4f8fc";

  return (
    <Box sx={{ width: "100%" }}>
      {/* Header */}
      <Box className="hero-section" sx={{ py: { xs: 6, md: 7 } }}>
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{ color: "#93d1ed", fontWeight: 700, letterSpacing: "0.08em" }}
          >
            HYPATIAN SYSTEMS RESEARCH
          </Typography>
          <Typography component="h1" variant="h3" fontWeight={700} sx={{ color: "#ffffff", mt: 0.5 }}>
            Security Research &amp; Engineering Blog
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#dbeafe", mt: 1.5, maxWidth: "780px", lineHeight: 1.65 }}
          >
            Production deep dives on Coraza WAF v3, OpenSearch SIEM &amp; Security Analytics,
            automated attacker IP quarantine, Kubernetes ingress security, and resilient data
            infrastructure.
          </Typography>
          <Stack direction="row" spacing={1.5} mt={3} flexWrap="wrap" useFlexGap>
            <Button
              component="a"
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              endIcon={<OpenInNewIcon />}
              sx={{
                bgcolor: "#93d1ed",
                color: "#061b33",
                fontWeight: 700,
                textTransform: "none",
                "&:hover": { bgcolor: "#b4dff3" },
              }}
            >
              Visit blog.hypatian.io
            </Button>
            <Button
              component="a"
              href={GITHUB_ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              endIcon={<OpenInNewIcon />}
              sx={{
                borderColor: "rgba(147, 209, 237, 0.6)",
                color: "#ffffff",
                fontWeight: 600,
                textTransform: "none",
                "&:hover": { borderColor: "#93d1ed", bgcolor: "rgba(147, 209, 237, 0.12)" },
              }}
            >
              GitHub Repositories
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Live Embedded Blog Reader + Telemetry Highlights */}
      <EmbeddedBlogSection showTelemetry defaultExpanded />

      {/* Additional Research Series */}
      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Typography component="h2" variant="h5" fontWeight={700} mb={1}>
          Systems &amp; Infrastructure Research Series
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
          Additional engineering architecture tracks maintained on{" "}
          <Box
            component="a"
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ color: isDark ? "#93d1ed" : "#0a335c", fontWeight: 700 }}
          >
            blog.hypatian.io
          </Box>
          .
        </Typography>

        <Grid container spacing={3} mb={5}>
          {UPCOMING_RESEARCH_SERIES.map((post) => (
            <Grid key={post.id} size={{ xs: 12, md: 6 }} sx={{ display: "flex" }}>
              <Card
                elevation={0}
                sx={{
                  width: "100%",
                  border: `1px solid ${borderColor}`,
                  bgcolor: "background.paper",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <CardContent sx={{ p: 3, display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <Stack direction="row" spacing={1} mb={1.25}>
                    <Chip label={post.category} size="small" variant="outlined" />
                    <Chip label={post.readTime} size="small" />
                  </Stack>
                  <Typography component="h3" variant="h6" fontWeight={700} gutterBottom>
                    {post.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6, flexGrow: 1, mb: 2 }}>
                    {post.summary}
                  </Typography>
                  <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                    {post.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{ bgcolor: surfaceTint, border: `1px solid ${borderColor}`, fontSize: "0.75rem" }}
                      />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Cyber Defense Implementation CTA */}
        <Box
          p={3.5}
          borderRadius={2}
          sx={{
            bgcolor: surfaceTint,
            border: `1px solid ${borderColor}`,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "center" },
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Want this Cyber Defense stack deployed in your environment?
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
              We engineer Coraza WAF v3, OpenSearch SIEM &amp; Security Analytics, and automated IP
              quarantine pipelines tailored to your infrastructure. Email{" "}
              <Box
                component="a"
                href={`mailto:${CONTACT_EMAIL}`}
                sx={{ color: isDark ? "#93d1ed" : "#0a335c", fontWeight: 700 }}
              >
                {CONTACT_EMAIL}
              </Box>{" "}
              for a custom quote.
            </Typography>
          </Box>
          <Button
            component={RouterLink}
            to="/contact?service=cyber-defense"
            variant="contained"
            color="primary"
            startIcon={<MailOutlineIcon />}
            sx={{ textTransform: "none", fontWeight: 600, whiteSpace: "nowrap" }}
          >
            Request Cyber Defense Quote
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Research;
