import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid2 as Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { CONTACT_EMAIL, PENTEST_TIERS } from "../data/securityData";

const SERVICE_OPTIONS = [
  { value: "seed-mvp", label: "Penetration Test / Audit — Tier 1: Seed / MVP ($1,500 fixed)" },
  { value: "early-startup", label: "Penetration Test / Audit — Tier 2: Early Startup ($2,500 fixed)" },
  { value: "growth-scale", label: "Penetration Test / Audit — Tier 3: Growth / Scale ($7,500 fixed)" },
  { value: "enterprise", label: "Penetration Test / Audit — Tier 4: Enterprise ($14k+ custom)" },
  { value: "cyber-defense", label: "Cyber Defense Engineering (WAF / SIEM / Kubernetes Hardening)" },
  { value: "incident-response", label: "Incident Response & Computer Forensics" },
  { value: "custom-quote", label: "Other / Custom Security Quote" },
];

const Contact: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const borderColor = isDark ? "#1c3a5c" : "#d8e5f1";
  const surfaceTint = isDark ? "rgba(147, 209, 237, 0.06)" : "#f4f8fc";

  const [searchParams] = useSearchParams();
  const initialSelection = useMemo(() => {
    const tierParam = searchParams.get("tier");
    const serviceParam = searchParams.get("service");
    const candidate = tierParam || serviceParam || "early-startup";
    return SERVICE_OPTIONS.some((opt) => opt.value === candidate) ? candidate : "early-startup";
  }, [searchParams]);

  const [service, setService] = useState(initialSelection);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [backendLoc, setBackendLoc] = useState("");
  const [routeCount, setRouteCount] = useState("");
  const [roleCount, setRoleCount] = useState("");
  const [targetWindow, setTargetWindow] = useState("");
  const [notes, setNotes] = useState("");
  const [statusMessage, setStatusMessage] = useState<{ severity: "success" | "info"; text: string } | null>(null);

  const isPentestSelection = PENTEST_TIERS.some((t) => t.id === service);

  const selectedLabel =
    SERVICE_OPTIONS.find((opt) => opt.value === service)?.label ?? "Security Engagement Inquiry";

  const emailDraft = useMemo(() => {
    const subject = `[Hypatian Quote Inquiry] ${selectedLabel}`;
    const lines = [
      "Hello Saad,",
      "",
      `I would like to request a quote for: ${selectedLabel}`,
      "",
      `Name: ${name || "(not provided)"}`,
      `Organization: ${organization || "(not provided)"}`,
    ];

    if (isPentestSelection) {
      lines.push(
        `Estimated Backend LOC: ${backendLoc || "(not provided)"}`,
        `Estimated API / WS Route Count: ${routeCount || "(not provided)"}`,
        `User Role Count: ${roleCount || "(not provided)"}`,
        `Target Testing Window: ${targetWindow || "(flexible)"}`
      );
    } else if (targetWindow) {
      lines.push(`Target Timeline / Urgency: ${targetWindow}`);
    }

    lines.push("", "Additional Scope / Context:", notes || "(describe application, environment, or incident details here)", "");
    return { subject, body: lines.join("\n") };
  }, [selectedLabel, isPentestSelection, name, organization, backendLoc, routeCount, roleCount, targetWindow, notes]);

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(emailDraft.subject)}&body=${encodeURIComponent(emailDraft.body)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setStatusMessage({
        severity: "success",
        text: `Copied ${CONTACT_EMAIL} to clipboard.`,
      });
    } catch {
      setStatusMessage({
        severity: "info",
        text: `Direct email: ${CONTACT_EMAIL}`,
      });
    }
  };

  const handleCopyDraft = async () => {
    const { subject, body } = emailDraft;
    const formatted = `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setStatusMessage({
        severity: "success",
        text: `Copied formatted quote inquiry for ${CONTACT_EMAIL} to clipboard.`,
      });
    } catch {
      setStatusMessage({
        severity: "info",
        text: `Use the Open Email button or send your inquiry directly to ${CONTACT_EMAIL}.`,
      });
    }
  };

  return (
    <Box sx={{ width: "100%" }}>
      {/* Header */}
      <Box className="hero-section" sx={{ py: { xs: 6, md: 7 } }}>
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{ color: "#93d1ed", fontWeight: 700, letterSpacing: "0.08em" }}
          >
            CONTACT HYPATIAN SYSTEMS
          </Typography>
          <Typography component="h1" variant="h3" fontWeight={700} sx={{ color: "#ffffff", mt: 0.5 }}>
            Contact Us &amp; Request a Quote
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#dbeafe", mt: 1.5, maxWidth: "780px", lineHeight: 1.65 }}
          >
            For fixed-scope penetration testing intake — or for custom quotes on Cyber Defense,
            WAF/SIEM engineering, Incident Response, Computer Forensics, or any service not listed
            on this site — email{" "}
            <Box
              component="a"
              href={`mailto:${CONTACT_EMAIL}`}
              sx={{ color: "#93d1ed", fontWeight: 700, textDecoration: "underline" }}
            >
              {CONTACT_EMAIL}
            </Box>{" "}
            directly.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        {statusMessage && (
          <Alert
            severity={statusMessage.severity}
            onClose={() => setStatusMessage(null)}
            sx={{ mb: 3 }}
          >
            {statusMessage.text}
          </Alert>
        )}

        <Grid container spacing={4} alignItems="flex-start">
          {/* Left Column: Direct Email & Scope Intake Info */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={3}>
              <Card
                elevation={1}
                sx={{
                  border: `2px solid ${isDark ? "#93d1ed" : "#0a335c"}`,
                  bgcolor: "background.paper",
                }}
              >
                <CardContent sx={{ p: 3.5 }}>
                  <Typography
                    variant="overline"
                    sx={{ color: isDark ? "#93d1ed" : "#0b4f8c", fontWeight: 700 }}
                  >
                    DIRECT EMAIL
                  </Typography>
                  <Typography component="h2" variant="h5" fontWeight={700} sx={{ mt: 0.5, mb: 1 }}>
                    {CONTACT_EMAIL}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65, mb: 2.5 }}>
                    Reach Saad Rana directly for fixed-scope penetration test scheduling and any
                    additional quotes on capabilities not covered under standard site pricing.
                  </Typography>
                  <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap>
                    <Button
                      id="contact-btn-direct-mailto"
                      component="a"
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("[Hypatian Systems] Security Quote Request")}`}
                      variant="contained"
                      color="primary"
                      startIcon={<MailOutlineIcon />}
                      sx={{ textTransform: "none", fontWeight: 600 }}
                    >
                      Email {CONTACT_EMAIL}
                    </Button>
                    <Button
                      id="contact-btn-copy-email"
                      variant="outlined"
                      startIcon={<ContentCopyIcon />}
                      onClick={handleCopyEmail}
                      sx={{ textTransform: "none", fontWeight: 600 }}
                    >
                      Copy Email
                    </Button>
                  </Stack>
                </CardContent>
              </Card>

              <Card
                elevation={0}
                sx={{ border: `1px solid ${borderColor}`, bgcolor: surfaceTint }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="subtitle1" fontWeight={700} mb={1.5}>
                    What to Include for a Fast Quote
                  </Typography>
                  <Stack spacing={1.1}>
                    {[
                      "Penetration Testing / Audits: Backend LOC, API & WebSocket route count, user role count, and target window",
                      "Cyber Defense: Cloud/Kubernetes stack, ingress topology, WAF/SIEM requirements, and traffic volume",
                      "Incident Response / Forensics: Nature of incident, affected systems, log sources available, and urgency",
                      "Mutual NDA & Rules of Engagement authorization templates are provided prior to kickoff",
                    ].map((item, idx) => (
                      <Stack key={idx} direction="row" spacing={1} alignItems="flex-start">
                        <CheckCircleOutlineIcon
                          sx={{
                            fontSize: 18,
                            mt: "2px",
                            color: isDark ? "#93d1ed" : "#0b4f8c",
                            flexShrink: 0,
                          }}
                        />
                        <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.55 }}>
                          {item}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Stack>
          </Grid>

          {/* Right Column: Interactive Email Quote Draft Builder */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Card elevation={1} sx={{ border: `1px solid ${borderColor}`, bgcolor: "background.paper" }}>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography component="h2" variant="h5" fontWeight={700}>
                  Prepare a Quote Email
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.75, mb: 3 }}>
                  Fill out optional scope details below to pre-populate an email to{" "}
                  <strong>{CONTACT_EMAIL}</strong> in your mail client, or copy the formatted
                  inquiry to send from any inbox.
                </Typography>

                <Stack spacing={2.25}>
                  <TextField
                    id="contact-select-service"
                    select
                    label="Capability / Engagement Type"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    fullWidth
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </MenuItem>
                    ))}
                  </TextField>

                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        id="contact-input-name"
                        label="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        fullWidth
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        id="contact-input-org"
                        label="Company / Organization"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        fullWidth
                      />
                    </Grid>
                  </Grid>

                  {isPentestSelection && (
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                          id="contact-input-loc"
                          label="Backend LOC (approx.)"
                          placeholder="e.g., 35k LOC"
                          value={backendLoc}
                          onChange={(e) => setBackendLoc(e.target.value)}
                          fullWidth
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                          id="contact-input-routes"
                          label="API / WS Routes"
                          placeholder="e.g., 180 routes"
                          value={routeCount}
                          onChange={(e) => setRouteCount(e.target.value)}
                          fullWidth
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                          id="contact-input-roles"
                          label="User Roles"
                          placeholder="e.g., 4 roles"
                          value={roleCount}
                          onChange={(e) => setRoleCount(e.target.value)}
                          fullWidth
                        />
                      </Grid>
                    </Grid>
                  )}

                  <TextField
                    id="contact-input-window"
                    label={isPentestSelection ? "Target Testing Window" : "Target Timeline / Urgency"}
                    placeholder={isPentestSelection ? "e.g., Next 2 weeks" : "e.g., Immediate / Q1 2027"}
                    value={targetWindow}
                    onChange={(e) => setTargetWindow(e.target.value)}
                    fullWidth
                  />

                  <TextField
                    id="contact-input-notes"
                    label="Scope Summary or Additional Questions"
                    placeholder="Briefly describe your stack, deployment architecture, or custom quote requirements..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    multiline
                    rows={4}
                    fullWidth
                  />

                  <Divider sx={{ my: 0.5, borderColor }} />

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                    <Button
                      id="contact-btn-open-mail"
                      component="a"
                      href={mailtoHref}
                      variant="contained"
                      color="primary"
                      size="large"
                      startIcon={<SendIcon />}
                      sx={{ textTransform: "none", fontWeight: 600 }}
                    >
                      Open Email to {CONTACT_EMAIL}
                    </Button>
                    <Button
                      id="contact-btn-copy-draft"
                      variant="outlined"
                      size="large"
                      startIcon={<ContentCopyIcon />}
                      onClick={handleCopyDraft}
                      sx={{ textTransform: "none", fontWeight: 600 }}
                    >
                      Copy Inquiry Text
                    </Button>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;
