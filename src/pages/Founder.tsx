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
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import VerifiedIcon from "@mui/icons-material/Verified";
import SchoolIcon from "@mui/icons-material/School";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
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
      <Box className="hero-section" sx={{ py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 8 }}>
              <Typography
                variant="overline"
                sx={{ color: "#93d1ed", fontWeight: 700, letterSpacing: "0.08em" }}
              >
                FOUNDER &amp; PENTEST LEAD &bull; {FOUNDER_PROFILE.location.toUpperCase()}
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
                variant="h6"
                sx={{ color: "#93d1ed", fontWeight: 600, mt: 0.5, mb: 2 }}
              >
                {FOUNDER_PROFILE.role}
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "#dbeafe", maxWidth: "740px", lineHeight: 1.7, mb: 3 }}
              >
                {FOUNDER_PROFILE.summary}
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
                  Work With Saad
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
                  LinkedIn Profile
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
                sx={{
                  p: 1,
                  borderRadius: 3,
                  bgcolor: "rgba(147, 209, 237, 0.12)",
                  border: "1px solid rgba(147, 209, 237, 0.35)",
                  maxWidth: 280,
                  width: "100%",
                }}
              >
                <Box
                  component="img"
                  src={saadPhoto}
                  alt="Saad Rana speaking at AWS re:Invent"
                  sx={{
                    width: "100%",
                    height: "auto",
                    borderRadius: 2,
                    display: "block",
                    objectFit: "cover",
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{ color: "#93d1ed", display: "block", textAlign: "center", mt: 1, fontWeight: 500 }}
                >
                  Saad Rana &bull; AWS re:Invent Instructor
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Key Credentials Strip */}
          <Grid container spacing={2} mt={4}>
            {FOUNDER_PROFILE.stats.map((stat) => (
              <Grid key={stat.label} size={{ xs: 12, sm: 6, md: 3 }}>
                <Box
                  sx={{
                    px: 2.25,
                    py: 1.75,
                    borderRadius: 2,
                    bgcolor: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(147, 209, 237, 0.25)",
                    height: "100%",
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

      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        {/* Core Practice Expertise */}
        <Box mb={6}>
          <Typography
            variant="overline"
            sx={{ color: isDark ? "#93d1ed" : "#0b4f8c", fontWeight: 700, letterSpacing: "0.08em" }}
          >
            PRACTITIONER EXPERTISE
          </Typography>
          <Typography component="h2" variant="h4" fontWeight={700} sx={{ mt: 0.5, mb: 2.5 }}>
            Core Security Engineering &amp; Offensive Domains
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {FOUNDER_PROFILE.domains.map((domain) => (
              <Chip
                key={domain}
                label={domain}
                sx={{
                  bgcolor: isDark ? "rgba(147, 209, 237, 0.14)" : "#e8f3fb",
                  color: isDark ? "#93d1ed" : "#0a335c",
                  fontWeight: 600,
                  py: 2.25,
                  px: 0.75,
                  fontSize: "0.875rem",
                }}
              />
            ))}
          </Stack>
        </Box>

        {/* Experience Timeline */}
        <Box mb={6}>
          <Stack direction="row" spacing={1.25} alignItems="center" mb={0.5}>
            <WorkOutlineIcon sx={{ color: isDark ? "#93d1ed" : "#0b4f8c" }} />
            <Typography
              variant="overline"
              sx={{ color: isDark ? "#93d1ed" : "#0b4f8c", fontWeight: 700, letterSpacing: "0.08em" }}
            >
              CAREER TRACK RECORD
            </Typography>
          </Stack>
          <Typography component="h2" variant="h4" fontWeight={700} sx={{ mb: 3 }}>
            Security Leadership &amp; Engineering Experience
          </Typography>

          <Stack spacing={2.5}>
            {FOUNDER_PROFILE.experience.map((item) => (
              <Card
                key={`${item.company}-${item.period}`}
                elevation={0}
                sx={{
                  border: `1px solid ${borderColor}`,
                  bgcolor: "background.paper",
                }}
              >
                <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "baseline" }}
                    spacing={0.5}
                    mb={1.5}
                  >
                    <Box>
                      <Typography component="h3" variant="h6" fontWeight={700}>
                        {item.company}
                      </Typography>
                      <Typography
                        variant="subtitle2"
                        fontWeight={600}
                        sx={{ color: isDark ? "#93d1ed" : "#0b4f8c" }}
                      >
                        {item.role}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
                      <Typography variant="body2" fontWeight={600}>
                        {item.period}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "text.secondary" }}>
                        {item.location}
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack spacing={1}>
                    {item.highlights.map((hl, idx) => (
                      <Stack key={idx} direction="row" spacing={1} alignItems="flex-start">
                        <CheckCircleOutlineIcon
                          sx={{
                            fontSize: 17,
                            mt: "3px",
                            color: isDark ? "#93d1ed" : "#0b4f8c",
                            flexShrink: 0,
                          }}
                        />
                        <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6 }}>
                          {hl}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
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
                  <Typography component="h2" variant="h5" fontWeight={700}>
                    Education
                  </Typography>
                </Stack>
                <Stack spacing={2.5} divider={<Divider />}>
                  {FOUNDER_PROFILE.education.map((edu) => (
                    <Box key={edu.school}>
                      <Typography variant="subtitle1" fontWeight={700}>
                        {edu.school}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.25 }}>
                        {edu.degree}
                      </Typography>
                      <Typography
                        variant="caption"
                        fontWeight={600}
                        sx={{ color: isDark ? "#93d1ed" : "#0b4f8c", display: "block", mt: 0.5 }}
                      >
                        {edu.period}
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
                  <Typography component="h2" variant="h5" fontWeight={700}>
                    Certifications, Patents &amp; Open Source
                  </Typography>
                </Stack>
                <Stack spacing={2} divider={<Divider />}>
                  {FOUNDER_PROFILE.credentials.map((cred) => (
                    <Box key={cred.title}>
                      <Typography variant="subtitle1" fontWeight={700}>
                        {cred.title}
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

        {/* Bottom CTA */}
        <Box
          sx={{
            p: { xs: 3.5, md: 4.5 },
            borderRadius: 3,
            background: "linear-gradient(135deg, #0a335c 0%, #061b33 100%)",
            color: "#ffffff",
            border: "1px solid rgba(147, 209, 237, 0.3)",
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid size={{ xs: 12, md: 8 }}>
              <Typography component="h2" variant="h5" fontWeight={700} sx={{ mb: 1 }}>
                Ready to Put Principal-Level Security Engineering Behind Your Product?
              </Typography>
              <Typography variant="body1" sx={{ color: "#dbeafe", lineHeight: 1.6 }}>
                Review fixed-scope penetration testing plans or email{" "}
                <Box
                  component="a"
                  href={`mailto:${CONTACT_EMAIL}`}
                  sx={{ color: "#93d1ed", fontWeight: 700, textDecoration: "underline" }}
                >
                  {CONTACT_EMAIL}
                </Box>{" "}
                directly to scope an engagement.
              </Typography>
            </Grid>
            <Grid
              size={{ xs: 12, md: 4 }}
              sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", justifyContent: { xs: "flex-start", md: "flex-end" } }}
            >
              <Button
                component={RouterLink}
                to="/pricing"
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  bgcolor: "#93d1ed",
                  color: "#061b33",
                  fontWeight: 700,
                  textTransform: "none",
                  "&:hover": { bgcolor: "#b4dff3" },
                }}
              >
                Pentest Pricing
              </Button>
              <Button
                component={RouterLink}
                to="/contact"
                variant="outlined"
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
                Contact
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Founder;
