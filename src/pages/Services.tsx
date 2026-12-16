import React, { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Collapse,
  Container,
  Divider,
  Grid2 as Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";
import BugReportIcon from "@mui/icons-material/BugReport";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import ManageSearchIcon from "@mui/icons-material/ManageSearch";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import ArticleIcon from "@mui/icons-material/Article";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import {
  BLOG_URL,
  CAPABILITIES,
  CONTACT_EMAIL,
  ENGAGEMENT_WORKFLOW,
  RESEARCH_POSTS,
  WAF_REPO_URL,
} from "../data/securityData";

const ICONS: Record<string, React.ReactNode> = {
  "cyber-defense": <SecurityIcon />,
  "penetration-testing": <BugReportIcon />,
  "security-audits": <FactCheckIcon />,
  "incident-response": <ManageSearchIcon />,
};

const Services: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const borderColor = isDark ? "#1c3a5c" : "#d8e5f1";
  const surfaceTint = isDark ? "rgba(147, 209, 237, 0.06)" : "#f4f8fc";
  const [showEmbeddedCyberPost, setShowEmbeddedCyberPost] = useState(true);
  const featuredCyberPost = RESEARCH_POSTS[0];

  return (
    <Box sx={{ width: "100%" }}>
      {/* Page Header */}
      <Box className="hero-section" sx={{ py: { xs: 6, md: 7 } }}>
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{ color: "#93d1ed", fontWeight: 700, letterSpacing: "0.08em" }}
          >
            HYPATIAN SYSTEMS LLC
          </Typography>
          <Typography component="h1" variant="h3" fontWeight={700} sx={{ color: "#ffffff", mt: 0.5 }}>
            Cybersecurity Capabilities
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#dbeafe", mt: 1.5, maxWidth: "760px", lineHeight: 1.65 }}
          >
            Hands-on offensive testing, white-box application security audits, autonomous
            cloud-native defense engineering, and incident response / computer forensics.
          </Typography>
        </Container>
      </Box>

      {/* Detailed Practice Areas */}
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        <Stack spacing={4}>
          {CAPABILITIES.map((cap) => (
            <Card
              key={cap.id}
              id={`capability-${cap.id}`}
              elevation={1}
              sx={{ border: `1px solid ${borderColor}`, bgcolor: "background.paper" }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Grid container spacing={4}>
                  <Grid size={{ xs: 12, md: 7 }}>
                    <Stack direction="row" spacing={1.5} alignItems="center" mb={1.5}>
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: 2,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: isDark ? "rgba(147, 209, 237, 0.14)" : "#e8f3fb",
                          color: isDark ? "#93d1ed" : "#0a335c",
                        }}
                      >
                        {ICONS[cap.id]}
                      </Box>
                      <Typography component="h2" variant="h5" fontWeight={700}>
                        {cap.title}
                      </Typography>
                    </Stack>

                    <Typography variant="body1" sx={{ color: "text.secondary", mb: 2.5, lineHeight: 1.65 }}>
                      {cap.summary}
                    </Typography>

                    <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.25 }}>
                      Technical Scope
                    </Typography>
                    <Stack spacing={1.1}>
                      {cap.bullets.map((bullet, idx) => (
                        <Stack key={idx} direction="row" spacing={1} alignItems="flex-start">
                          <CheckCircleOutlineIcon
                            sx={{
                              fontSize: 18,
                              mt: "2px",
                              color: isDark ? "#93d1ed" : "#0b4f8c",
                              flexShrink: 0,
                            }}
                          />
                          <Typography variant="body2" sx={{ lineHeight: 1.55 }}>
                            {bullet}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Grid>

                  <Grid size={{ xs: 12, md: 5 }}>
                    <Box
                      sx={{
                        p: 3,
                        height: "100%",
                        borderRadius: 2,
                        bgcolor: surfaceTint,
                        border: `1px solid ${borderColor}`,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box>
                        <Typography variant="subtitle2" fontWeight={700} mb={1.5}>
                          Deliverables
                        </Typography>
                        <Stack spacing={1} mb={2.5}>
                          {cap.deliverables.map((item, idx) => (
                            <Typography key={idx} variant="body2" sx={{ color: "text.secondary" }}>
                              &bull; {item}
                            </Typography>
                          ))}
                        </Stack>

                        {cap.id === "cyber-defense" && (
                          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap mb={2.5}>
                            <Chip
                              component={RouterLink}
                              to="/research"
                              clickable
                              size="small"
                              icon={<ArticleIcon sx={{ fontSize: 14 }} />}
                              label="Research & Blog"
                              color="primary"
                              variant="outlined"
                            />
                            <Chip
                              component="a"
                              href={WAF_REPO_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              clickable
                              size="small"
                              icon={<OpenInNewIcon sx={{ fontSize: 14 }} />}
                              label="Coraza WAF Repo"
                              variant="outlined"
                            />
                            <Chip
                              component="a"
                              href={BLOG_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              clickable
                              size="small"
                              icon={<OpenInNewIcon sx={{ fontSize: 14 }} />}
                              label="blog.hypatian.io"
                              variant="outlined"
                            />
                          </Stack>
                        )}
                      </Box>

                      <Box>
                        <Divider sx={{ mb: 2, borderColor }} />
                        <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 1.25 }}>
                          {cap.pricingNote}
                        </Typography>
                        <Button
                          component={RouterLink}
                          to={cap.pricingLink}
                          variant="contained"
                          color="primary"
                          fullWidth
                          endIcon={<ArrowForwardIcon />}
                          sx={{ textTransform: "none", fontWeight: 600 }}
                        >
                          {cap.pricingLink === "/pricing" ? "View Fixed Pricing" : "Request Custom Quote"}
                        </Button>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>

                {/* Embedded Cyber Defense Research Post directly inside Cyber Defense offering */}
                {cap.id === "cyber-defense" && (
                  <Box mt={4} pt={3} sx={{ borderTop: `1px solid ${borderColor}` }}>
                    <Stack
                      direction={{ xs: "column", md: "row" }}
                      justifyContent="space-between"
                      alignItems={{ xs: "flex-start", md: "center" }}
                      spacing={2}
                      mb={2}
                    >
                      <Box>
                        <Typography
                          variant="overline"
                          sx={{ color: isDark ? "#93d1ed" : "#0b4f8c", fontWeight: 700, letterSpacing: "0.08em" }}
                        >
                          FEATURED RESEARCH &bull; CORAZA WAF + OPENSEARCH SIEM
                        </Typography>
                        <Typography component="h3" variant="h6" fontWeight={700}>
                          {featuredCyberPost.title}
                        </Typography>
                      </Box>
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        <Button
                          id="cyber-defense-toggle-embed"
                          size="small"
                          variant="outlined"
                          onClick={() => setShowEmbeddedCyberPost((prev) => !prev)}
                          endIcon={showEmbeddedCyberPost ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                          sx={{ textTransform: "none", fontWeight: 600 }}
                        >
                          {showEmbeddedCyberPost ? "Hide Embedded Post" : "Show Embedded Post"}
                        </Button>
                        <Button
                          component="a"
                          href={featuredCyberPost.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          size="small"
                          variant="contained"
                          color="primary"
                          endIcon={<OpenInNewIcon sx={{ fontSize: 15 }} />}
                          sx={{ textTransform: "none", fontWeight: 600 }}
                        >
                          Open Full Article
                        </Button>
                      </Stack>
                    </Stack>

                    <Collapse in={showEmbeddedCyberPost}>
                      <Box
                        sx={{
                          borderRadius: 2,
                          overflow: "hidden",
                          border: `1px solid ${borderColor}`,
                          bgcolor: "#070a12",
                          lineHeight: 0,
                        }}
                      >
                        <iframe
                          id="cyber-defense-blog-iframe"
                          title="Cyber Defense Research — Coraza WAF v3 & OpenSearch Security Analytics"
                          src={featuredCyberPost.url}
                          loading="lazy"
                          sandbox="allow-same-origin allow-scripts allow-popups allow-popups-to-escape-sandbox"
                          style={{
                            width: "100%",
                            height: "580px",
                            border: "none",
                            display: "block",
                            backgroundColor: "#070a12",
                          }}
                        />
                      </Box>
                    </Collapse>
                  </Box>
                )}
              </CardContent>
            </Card>
          ))}
        </Stack>

        {/* Audit & Pentest Workflow */}
        <Box mt={7}>
          <Typography
            variant="overline"
            sx={{ color: isDark ? "#93d1ed" : "#0b4f8c", fontWeight: 700, letterSpacing: "0.08em" }}
          >
            HOW WE EXECUTE
          </Typography>
          <Typography component="h2" variant="h4" fontWeight={700} sx={{ mt: 0.5, mb: 3 }}>
            Security Audit &amp; Penetration Testing Workflow
          </Typography>

          <Grid container spacing={2.5}>
            {ENGAGEMENT_WORKFLOW.map((phase) => (
              <Grid key={phase.step} size={{ xs: 12, sm: 6, lg: 3 }} sx={{ display: "flex" }}>
                <Card
                  elevation={0}
                  sx={{
                    width: "100%",
                    border: `1px solid ${borderColor}`,
                    bgcolor: "background.paper",
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Typography
                      variant="h5"
                      fontWeight={700}
                      sx={{ color: isDark ? "#93d1ed" : "#0b4f8c", mb: 1 }}
                    >
                      {phase.step}
                    </Typography>
                    <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                      {phase.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6 }}>
                      {phase.detail}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Bottom CTA */}
        <Box
          mt={6}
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
              Need something outside standard fixed-scope testing?
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
              Email{" "}
              <Box
                component="a"
                href={`mailto:${CONTACT_EMAIL}`}
                sx={{ color: isDark ? "#93d1ed" : "#0a335c", fontWeight: 700 }}
              >
                {CONTACT_EMAIL}
              </Box>{" "}
              for custom quotes on WAF/SIEM architecture, incident response, forensics, or cloud
              security engineering.
            </Typography>
          </Box>
          <Button
            component={RouterLink}
            to="/contact"
            variant="contained"
            color="primary"
            startIcon={<MailOutlineIcon />}
            sx={{ textTransform: "none", fontWeight: 600, whiteSpace: "nowrap" }}
          >
            Contact Us
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Services;
