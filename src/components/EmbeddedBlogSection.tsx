import React, { useState } from "react";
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
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useTheme,
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ArticleIcon from "@mui/icons-material/Article";
import CodeIcon from "@mui/icons-material/Code";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import UnfoldLessIcon from "@mui/icons-material/UnfoldLess";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import {
  BLOG_URL,
  FEATURED_BLOG_POST_URL,
  RESEARCH_POSTS,
  WAF_REPO_URL,
} from "../data/securityData";

interface EmbeddedBlogSectionProps {
  compact?: boolean;
  showTelemetry?: boolean;
  defaultExpanded?: boolean;
}

type EmbedSource = "article" | "hub";

const EmbeddedBlogSection: React.FC<EmbeddedBlogSectionProps> = ({
  compact = false,
  showTelemetry = false,
  defaultExpanded = false,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const borderColor = isDark ? "#1c3a5c" : "#d8e5f1";
  const surfaceTint = isDark ? "rgba(147, 209, 237, 0.06)" : "#f4f8fc";

  const featured = RESEARCH_POSTS[0];
  const [embedSource, setEmbedSource] = useState<EmbedSource>("article");
  const [expanded, setExpanded] = useState<boolean>(defaultExpanded);

  const iframeUrl = embedSource === "article" ? FEATURED_BLOG_POST_URL : `${BLOG_URL}/`;
  const iframeHeight = expanded ? 920 : compact ? 540 : 680;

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

        {/* Live Embedded Blog Post Reader */}
        <Card
          elevation={1}
          sx={{
            border: `1px solid ${borderColor}`,
            bgcolor: "background.paper",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              px: 2.5,
              py: 1.5,
              bgcolor: isDark ? "#082341" : "#0a335c",
              color: "#ffffff",
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              gap: 1.5,
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap>
              <Typography variant="subtitle2" fontWeight={700} sx={{ color: "#93d1ed" }}>
                EMBEDDED LIVE BLOG
              </Typography>
              <ToggleButtonGroup
                size="small"
                exclusive
                value={embedSource}
                onChange={(_, val: EmbedSource | null) => {
                  if (val) setEmbedSource(val);
                }}
                sx={{
                  bgcolor: "rgba(255,255,255,0.08)",
                  "& .MuiToggleButton-root": {
                    color: "#cbd5e1",
                    borderColor: "rgba(147, 209, 237, 0.3)",
                    textTransform: "none",
                    fontWeight: 600,
                    px: 1.5,
                    py: 0.4,
                    fontSize: "0.78rem",
                    "&.Mui-selected": {
                      bgcolor: "#93d1ed",
                      color: "#061b33",
                      "&:hover": { bgcolor: "#b4dff3" },
                    },
                  },
                }}
              >
                <ToggleButton value="article">Coraza WAF &amp; OpenSearch SIEM Post</ToggleButton>
                <ToggleButton value="hub">blog.hypatian.io Index</ToggleButton>
              </ToggleButtonGroup>
            </Stack>

            <Stack direction="row" spacing={1} alignItems="center">
              <Button
                id="research-btn-toggle-height"
                size="small"
                onClick={() => setExpanded((prev) => !prev)}
                startIcon={expanded ? <UnfoldLessIcon /> : <UnfoldMoreIcon />}
                sx={{
                  color: "#ffffff",
                  borderColor: "rgba(147, 209, 237, 0.4)",
                  textTransform: "none",
                  fontSize: "0.78rem",
                }}
                variant="outlined"
              >
                {expanded ? "Compact View" : "Expand Reader"}
              </Button>
              <Button
                component="a"
                href={iframeUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                endIcon={<OpenInNewIcon sx={{ fontSize: 15 }} />}
                sx={{
                  color: "#93d1ed",
                  textTransform: "none",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                }}
              >
                New Tab
              </Button>
            </Stack>
          </Box>

          <Box sx={{ width: "100%", bgcolor: "#070a12", lineHeight: 0 }}>
            <iframe
              id="embedded-blog-iframe"
              title={
                embedSource === "article"
                  ? "Hypatian Systems Research — Coraza WAF v3 & OpenSearch SIEM Defense Stack"
                  : "Hypatian Systems Research Blog"
              }
              src={iframeUrl}
              loading="lazy"
              sandbox="allow-same-origin allow-scripts allow-popups allow-popups-to-escape-sandbox"
              style={{
                width: "100%",
                height: `${iframeHeight}px`,
                border: "none",
                display: "block",
                backgroundColor: "#070a12",
                transition: "height 0.25s ease",
              }}
            />
          </Box>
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
