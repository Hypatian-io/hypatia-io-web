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
import ArticleIcon from "@mui/icons-material/Article";
import CodeIcon from "@mui/icons-material/Code";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import {
  BLOG_URL,
  RESEARCH_POSTS,
  WAF_REPO_URL,
} from "../data/securityData";

interface EmbeddedBlogSectionProps {
  compact?: boolean;
  showTelemetry?: boolean;
  defaultExpanded?: boolean;
}

const EmbeddedBlogSection: React.FC<EmbeddedBlogSectionProps> = ({
  compact = false,
  showTelemetry = false,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const borderColor = isDark ? "#1c3a5c" : "#d8e5f1";
  const surfaceTint = isDark ? "rgba(147, 209, 237, 0.06)" : "#f4f8fc";

  const featured = RESEARCH_POSTS[0];

  return (
    <Box id="research-showcase" component="section" sx={{ py: { xs: 6, md: 8 }, width: "100%" }}>
      <Container maxWidth="lg">
        {/* Header */}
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
              HYPATIAN SYSTEMS RESEARCH &bull; CYBER DEFENSE PUBLICATIONS
            </Typography>
            <Typography component="h2" variant="h4" fontWeight={700} sx={{ mt: 0.5 }}>
              Published Research: Coraza WAF, OpenSearch SIEM &amp; Security Analytics
            </Typography>
            <Typography variant="body1" sx={{ color: "text.secondary", mt: 1, maxWidth: "780px" }}>
              Read our live engineering write-ups directly below or on{" "}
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
          </Box>
          <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap>
            {compact && (
              <Button
                id="research-btn-full-page"
                component={RouterLink}
                to="/research"
                variant="contained"
                color="primary"
                size="small"
                endIcon={<ArrowForwardIcon />}
                sx={{ textTransform: "none", fontWeight: 600 }}
              >
                Research Hub
              </Button>
            )}
            <Button
              id="research-btn-blog-external"
              component="a"
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              size="small"
              endIcon={<OpenInNewIcon />}
              sx={{ textTransform: "none", fontWeight: 600 }}
            >
              Open blog.hypatian.io
            </Button>
          </Stack>
        </Stack>

        {/* Featured Cyber Defense Post Summary Card */}
        <Card
          elevation={1}
          sx={{
            mb: 3.5,
            border: `1px solid ${borderColor}`,
            bgcolor: "background.paper",
            overflow: "hidden",
          }}
        >
          <Grid container>
            <Grid size={{ xs: 12, md: 7 }}>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap mb={1.5}>
                  <Chip
                    label="Featured Cyber Defense Case Study"
                    size="small"
                    sx={{
                      bgcolor: isDark ? "rgba(147, 209, 237, 0.16)" : "#dceefa",
                      color: isDark ? "#93d1ed" : "#0a335c",
                      fontWeight: 700,
                    }}
                  />
                  <Chip label={featured.readTime} size="small" variant="outlined" />
                </Stack>

                <Typography component="h3" variant="h5" fontWeight={700} sx={{ lineHeight: 1.3, mb: 1.5 }}>
                  {featured.title}
                </Typography>

                <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65, mb: 2.25 }}>
                  {featured.summary}
                </Typography>

                <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap mb={3}>
                  {featured.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                      sx={{
                        bgcolor: surfaceTint,
                        border: `1px solid ${borderColor}`,
                        fontWeight: 600,
                        fontSize: "0.75rem",
                      }}
                    />
                  ))}
                </Stack>

                <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap>
                  <Button
                    id="research-btn-open-article"
                    component="a"
                    href={featured.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="contained"
                    color="primary"
                    startIcon={<ArticleIcon />}
                    endIcon={<OpenInNewIcon />}
                    sx={{ textTransform: "none", fontWeight: 600 }}
                  >
                    Read Full Article
                  </Button>
                  <Button
                    id="research-btn-waf-repo"
                    component="a"
                    href={WAF_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    startIcon={<CodeIcon />}
                    endIcon={<OpenInNewIcon />}
                    sx={{ textTransform: "none", fontWeight: 600 }}
                  >
                    Reference Repo
                  </Button>
                </Stack>
              </CardContent>
            </Grid>

            <Grid
              size={{ xs: 12, md: 5 }}
              sx={{
                bgcolor: "#070a12",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                borderLeft: { md: `1px solid ${borderColor}` },
                borderTop: { xs: `1px solid ${borderColor}`, md: "none" },
                p: 2,
              }}
            >
              <Box
                component="a"
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ display: "block", textDecoration: "none" }}
              >
                <Box
                  component="img"
                  src={featured.previewImage}
                  alt="OpenSearch WAF & Security Analytics Telemetry Dashboard"
                  loading="lazy"
                  sx={{
                    width: "100%",
                    height: "auto",
                    borderRadius: 1.5,
                    border: "1px solid rgba(147, 209, 237, 0.25)",
                    display: "block",
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{ color: "#93d1ed", display: "block", mt: 1.25, textAlign: "center" }}
                >
                  Live OpenSearch WAF &amp; Security Analytics telemetry from production cluster
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Card>

        {/* Optional Production Telemetry Gallery */}
        {showTelemetry && featured.telemetryShots && (
          <Box mt={5}>
            <Typography component="h3" variant="h6" fontWeight={700} mb={2}>
              Production Cyber Defense Telemetry Highlights
            </Typography>
            <Grid container spacing={2.5}>
              {featured.telemetryShots.map((shot) => (
                <Grid key={shot.title} size={{ xs: 12, md: 4 }} sx={{ display: "flex" }}>
                  <Card
                    elevation={0}
                    sx={{
                      width: "100%",
                      border: `1px solid ${borderColor}`,
                      bgcolor: "background.paper",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Box
                      component="a"
                      href={shot.imageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ display: "block", bgcolor: "#070a12", p: 1 }}
                    >
                      <Box
                        component="img"
                        src={shot.imageUrl}
                        alt={shot.title}
                        loading="lazy"
                        sx={{
                          width: "100%",
                          height: 190,
                          objectFit: "cover",
                          objectPosition: "top",
                          borderRadius: 1,
                          display: "block",
                        }}
                      />
                    </Box>
                    <CardContent sx={{ p: 2.25, flexGrow: 1 }}>
                      <Typography variant="subtitle2" fontWeight={700}>
                        {shot.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
                        {shot.caption}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default EmbeddedBlogSection;
