import React from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid2 as Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import SchoolIcon from "@mui/icons-material/School";
import VerifiedIcon from "@mui/icons-material/Verified";
import saadPhoto from "../assets/saad_profile.jpg";
import { CONTACT_EMAIL, FOUNDER_PROFILE } from "../data/securityData";

const Founder: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const borderColor = isDark ? "#1c3a5c" : "#d8e5f1";
  const surfaceTint = isDark ? "rgba(147, 209, 237, 0.06)" : "#f4f8fc";

  return (
    <Box sx={{ width: "100%" }}>
      {/* Hero */}
      <Box className="hero-section" sx={{ py: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 8 }}>
              <Typography
                variant="overline"
                sx={{ color: "#93d1ed", fontWeight: 700, letterSpacing: "0.08em" }}
              >
                {FOUNDER_PROFILE.role.toUpperCase()} &bull; {FOUNDER_PROFILE.location.toUpperCase()}
              </Typography>
              <Typography
                component="h1"
                variant="h3"
                fontWeight={700}
                sx={{ color: "#ffffff", mt: 0.5 }}
              >
                {FOUNDER_PROFILE.name}
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "#dbeafe", maxWidth: "700px", lineHeight: 1.7, mt: 1.5, mb: 3 }}
              >
                {FOUNDER_PROFILE.intro}
              </Typography>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} flexWrap="wrap" useFlexGap>
                <Button
                  id="founder-btn-contact"
                  component={RouterLink}
                  to="/contact"
                  variant="contained"
                  startIcon={<MailOutlineIcon />}
                  sx={{
                    bgcolor: "#93d1ed",
                    color: "#061b33",
                    fontWeight: 700,
                    textTransform: "none",
                    px: 3,
                    "&:hover": { bgcolor: "#b4dff3" },
                  }}
                >
                  Get in Touch
                </Button>
                <Button
                  id="founder-btn-linkedin"
                  component="a"
                  href={FOUNDER_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  endIcon={<OpenInNewIcon fontSize="small" />}
                  sx={{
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
                  LinkedIn
                </Button>
                <Button
                  id="founder-btn-aws-blog"
                  component="a"
                  href={FOUNDER_PROFILE.awsBlogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="text"
                  endIcon={<OpenInNewIcon fontSize="small" />}
                  sx={{
                    color: "#93d1ed",
                    fontWeight: 600,
                    textTransform: "none",
                    "&:hover": { bgcolor: "rgba(147, 209, 237, 0.1)" },
                  }}
                >
                  AWS Open Source Blog
                </Button>
              </Stack>
            </Grid>

            <Grid
              size={{ xs: 12, md: 4 }}
              sx={{ display: "flex", justifyContent: { xs: "center", md: "flex-end" } }}
            >
              <Box
                component="img"
                src={saadPhoto}
                alt="Saad Rana at AWS re:Invent"
                sx={{
                  width: "100%",
                  maxWidth: 250,
                  height: "auto",
                  borderRadius: 2.5,
                  border: "1px solid rgba(147, 209, 237, 0.35)",
                  display: "block",
                  objectFit: "cover",
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        {/* Background & Story */}
        <Grid container spacing={5} mb={6}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography
              variant="overline"
              sx={{ color: isDark ? "#93d1ed" : "#0b4f8c", fontWeight: 700, letterSpacing: "0.08em" }}
            >
              BACKGROUND
            </Typography>
            <Typography component="h2" variant="h4" fontWeight={700} sx={{ mt: 0.5, mb: 2.5 }}>
              The Practice Behind Hypatian Systems
            </Typography>
            <Stack spacing={2}>
              {FOUNDER_PROFILE.story.map((paragraph, idx) => (
                <Typography
                  key={idx}
                  variant="body1"
                  sx={{ color: "text.secondary", lineHeight: 1.75 }}
                >
                  {paragraph}
                </Typography>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Card
              elevation={0}
              sx={{
                border: `1px solid ${borderColor}`,
                bgcolor: surfaceTint,
                height: "100%",
              }}
            >
              <CardContent sx={{ p: 3.5 }}>
                <Typography
                  variant="overline"
                  sx={{ color: isDark ? "#93d1ed" : "#0b4f8c", fontWeight: 700, letterSpacing: "0.08em" }}
                >
                  AREAS OF EXPERTISE
                </Typography>
                <Typography component="h3" variant="h6" fontWeight={700} sx={{ mt: 0.5, mb: 2 }}>
                  What I Work On
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {FOUNDER_PROFILE.domains.map((domain) => (
                    <Chip
                      key={domain}
                      label={domain}
                      size="small"
                      sx={{
                        bgcolor: isDark ? "rgba(147, 209, 237, 0.14)" : "#ffffff",
                        border: `1px solid ${borderColor}`,
                        color: isDark ? "#93d1ed" : "#0a335c",
                        fontWeight: 500,
                        py: 1.75,
                      }}
                    />
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Experience Summary (Redacted non-Amazon companies) */}
        <Box mb={6}>
          <Typography
            variant="overline"
            sx={{ color: isDark ? "#93d1ed" : "#0b4f8c", fontWeight: 700, letterSpacing: "0.08em" }}
          >
            EXPERIENCE
          </Typography>
          <Typography component="h2" variant="h4" fontWeight={700} sx={{ mt: 0.5, mb: 3 }}>
            Where That Experience Comes From
          </Typography>

          <Grid container spacing={3}>
            {FOUNDER_PROFILE.chapters.map((chapter) => (
              <Grid key={chapter.title} size={{ xs: 12, md: 4 }} sx={{ display: "flex" }}>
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
                      variant="caption"
                      fontWeight={700}
                      sx={{ color: isDark ? "#93d1ed" : "#0b4f8c", letterSpacing: "0.04em" }}
                    >
                      {chapter.context.toUpperCase()}
                    </Typography>
                    <Typography component="h3" variant="h6" fontWeight={700} sx={{ mt: 0.5, mb: 1.25 }}>
                      {chapter.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65 }}>
                      {chapter.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Education & Credentials */}
        <Grid container spacing={3} mb={6}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Card
              elevation={0}
              sx={{
                height: "100%",
                border: `1px solid ${borderColor}`,
                bgcolor: surfaceTint,
              }}
            >
              <CardContent sx={{ p: 3.5 }}>
                <Stack direction="row" spacing={1.25} alignItems="center" mb={2}>
                  <SchoolIcon sx={{ color: isDark ? "#93d1ed" : "#0a335c" }} />
                  <Typography component="h2" variant="h6" fontWeight={700}>
                    Education
                  </Typography>
                </Stack>
                <Stack spacing={2} divider={<Divider />}>
                  {FOUNDER_PROFILE.education.map((edu) => (
                    <Box key={edu.school}>
                      <Typography variant="subtitle1" fontWeight={700}>
                        {edu.school}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        {edu.degree} &bull; {edu.period}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Card
              elevation={0}
              sx={{
                height: "100%",
                border: `1px solid ${borderColor}`,
                bgcolor: "background.paper",
              }}
            >
              <CardContent sx={{ p: 3.5 }}>
                <Stack direction="row" spacing={1.25} alignItems="center" mb={2}>
                  <VerifiedIcon sx={{ color: isDark ? "#93d1ed" : "#0a335c" }} />
                  <Typography component="h2" variant="h6" fontWeight={700}>
                    Certifications, Patent &amp; Open Source
                  </Typography>
                </Stack>
                <Stack spacing={2} divider={<Divider />}>
                  {FOUNDER_PROFILE.credentials.map((cred) => (
                    <Box key={cred.title}>
                      <Typography variant="subtitle2" fontWeight={700}>
                        {"url" in cred && cred.url ? (
                          <Box
                            component="a"
                            href={cred.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                              color: isDark ? "#93d1ed" : "#0a335c",
                              textDecoration: "underline",
                            }}
                          >
                            {cred.title}
                          </Box>
                        ) : (
                          cred.title
                        )}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.25 }}>
                        {cred.detail}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Simple Contact Note */}
        <Box
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 2.5,
            border: `1px solid ${borderColor}`,
            bgcolor: surfaceTint,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Have a project or scope in mind?
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
              Reach out directly at{" "}
              <Box
                component="a"
                href={`mailto:${CONTACT_EMAIL}`}
                sx={{ color: isDark ? "#93d1ed" : "#0a335c", fontWeight: 700, textDecoration: "underline" }}
              >
                {CONTACT_EMAIL}
              </Box>{" "}
              or view our fixed-scope pentest pricing.
            </Typography>
          </Box>
          <Stack direction="row" spacing={1.5} flexShrink={0}>
            <Button
              component={RouterLink}
              to="/pricing"
              variant="outlined"
              sx={{ textTransform: "none", fontWeight: 600 }}
            >
              Pricing
            </Button>
            <Button
              component={RouterLink}
              to="/contact"
              variant="contained"
              sx={{ textTransform: "none", fontWeight: 600 }}
            >
              Contact
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Founder;
