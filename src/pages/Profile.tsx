import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Paper, Avatar, Grid, Divider, Alert, CircularProgress, FormControlLabel, Switch, Button, TextField, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, MenuItem, Select, FormControl, InputLabel, IconButton, Card, CardContent } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ReceiptIcon from '@mui/icons-material/Receipt';
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { useAuth } from '../context/AuthContext';

interface UserProfile {
  username: string;
  email: string;
  role: string;
  profile_image_url: string | null;
}

interface RentalStatus {
  rent_notifications_enabled: boolean;
  sms_notifications_enabled: boolean;
  phone_number: string;
  property_address: string;
  rent_amount: number;
  lease_expiry_date: string | null;
  reminder_day_of_month: number;
  rental_contract_url: string | null;
  rental_contract_filename: string | null;
}

interface PaymentRecord {
  id: number;
  amount: number;
  due_date: string;
  status: string;
  receipt_image_url: string | null;
  paid_at: string | null;
}

const Profile: React.FC = () => {
  const { refreshUser } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [rental, setRental] = useState<RentalStatus | null>(null);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Notification fields state
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [reminderDay, setReminderDay] = useState<number>(28);
  const [savingPrefs, setSavingPrefs] = useState(false);
  const [prefsSuccess, setPrefsSuccess] = useState(false);
  const [uploadingPaymentId, setUploadingPaymentId] = useState<number | null>(null);

  const fetchData = async () => {
    try {
      // Fetch Profile
      const profileRes = await fetch('/api/profile');
      if (!profileRes.ok) {
        setError('Failed to load profile. Please login.');
        setLoading(false);
        return;
      }
      const profileData = await profileRes.json();
      setProfile(profileData);

      // Fetch Rental Status
      const rentalRes = await fetch('/api/rental/status');
      if (rentalRes.ok) {
        const rentalData = await rentalRes.json();
        setRental(rentalData);
        setEmailEnabled(rentalData.rent_notifications_enabled);
        setSmsEnabled(rentalData.sms_notifications_enabled);
        setPhoneNumber(rentalData.phone_number || '');
        setReminderDay(rentalData.reminder_day_of_month || 28);
      }

      // Fetch Payments
      const paymentsRes = await fetch('/api/rental/payments');
      if (paymentsRes.ok) {
        const paymentsData = await paymentsRes.json();
        setPayments(paymentsData);
      }
    } catch (err) {
      setError('An error occurred while fetching data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [refreshUser]);

  const handleSavePreferences = async () => {
    setSavingPrefs(true);
    setPrefsSuccess(false);
    try {
      const response = await fetch('/api/rental/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email_enabled: emailEnabled,
          sms_enabled: smsEnabled,
          phone_number: phoneNumber,
          reminder_day_of_month: reminderDay
        })
      });
      if (response.ok) {
        const data = await response.json();
        if (rental) {
          setRental({
            ...rental,
            rent_notifications_enabled: data.rent_notifications_enabled,
            sms_notifications_enabled: data.sms_notifications_enabled,
            phone_number: data.phone_number,
            reminder_day_of_month: data.reminder_day_of_month
          });
        }
        setPrefsSuccess(true);
      } else {
        alert('Failed to update notification preferences');
      }
    } catch (err) {
      console.error('Error saving notification preferences', err);
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleReceiptUpload = async (paymentId: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    const file = files[0];
    setUploadingPaymentId(paymentId);
    
    const formData = new FormData();
    formData.append('receipt', file);

    try {
      const response = await fetch(`/api/rental/payments/${paymentId}/receipt`, {
        method: 'POST',
        body: formData
      });
      if (response.ok) {
        alert('Payment receipt uploaded successfully. Status set to Pending Verification.');
        fetchData(); // reload payments list
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to upload receipt');
      }
    } catch (err) {
      console.error('Error uploading receipt', err);
      alert('An error occurred during file upload');
    } finally {
      setUploadingPaymentId(null);
    }
  };

  const getStatusChipColor = (status: string) => {
    switch (status) {
      case 'PAID':
        return 'success';
      case 'PENDING_VERIFICATION':
        return 'warning';
      default:
        return 'error';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'PAID':
        return 'Paid';
      case 'PENDING_VERIFICATION':
        return 'Pending Verification';
      default:
        return 'Unpaid';
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  if (!profile) return null;

  const upcomingPayments = payments.filter(p => p.status !== 'PAID');
  const pastPayments = payments.filter(p => p.status === 'PAID');

  return (
    <Container maxWidth="md" sx={{ mb: 8 }}>
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        
        {/* User Card */}
        <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: '15px' }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={4} sx={{ display: 'flex', justifyContent: 'center' }}>
              <Avatar
                src={profile.profile_image_url ? `/api${profile.profile_image_url}` : undefined}
                sx={{ width: 150, height: 150, boxShadow: 3 }}
              >
                {!profile.profile_image_url && profile.username.charAt(0).toUpperCase()}
              </Avatar>
            </Grid>
            <Grid item xs={12} md={8}>
              <Typography variant="h3" fontWeight={700} sx={{ fontFamily: "'Poppins', sans-serif" }}>
                {profile.username}
              </Typography>
              <Typography variant="h6" color="textSecondary" gutterBottom>
                {profile.role.replace('_', ' ').toUpperCase()}
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Email:</strong> {profile.email}
              </Typography>
              
              {/* Dynamic Property Details (Only for non-admins) */}
              {profile.role !== 'corporate_user' && rental && rental.property_address && (
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={12} sm={6} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <HomeWorkIcon color="primary" fontSize="small" />
                    <Typography variant="body2">
                      <strong>Property:</strong> {rental.property_address}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AttachMoneyIcon color="primary" fontSize="small" />
                    <Typography variant="body2">
                      <strong>Monthly Rent:</strong> ${rental.rent_amount.toFixed(2)}
                    </Typography>
                  </Grid>
                  {rental.lease_expiry_date && (
                    <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CalendarTodayIcon color="primary" fontSize="small" />
                      <Typography variant="body2">
                        <strong>Lease Expiry:</strong> {new Date(rental.lease_expiry_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                      </Typography>
                    </Grid>
                  )}
                </Grid>
              )}
            </Grid>
          </Grid>
        </Paper>

        {profile.role !== 'corporate_user' && (
          <>
            {/* Lease Agreement */}
            {rental && (
              <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: '15px' }}>
                <Typography variant="h5" fontWeight={700} gutterBottom>
                  Lease Agreement
                </Typography>
                <Divider sx={{ my: 2 }} />
                {rental.rental_contract_url ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                    <DescriptionIcon color="primary" sx={{ fontSize: 40 }} />
                    <Box>
                      <Typography variant="body1" fontWeight={500}>
                        Active Rental Lease Agreement (PDF)
                      </Typography>
                      <Typography variant="body2" color="textSecondary" sx={{ mb: 1.5 }}>
                        Legally signed lease contract.
                      </Typography>
                      <Button 
                        variant="contained" 
                        color="primary"
                        href={`/api${rental.rental_contract_url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{ textTransform: 'none' }}
                      >
                        Download Agreement
                      </Button>
                    </Box>
                  </Box>
                ) : (
                  <Alert severity="info" sx={{ mt: 2 }}>
                    No active rental contract PDF has been uploaded by the admin yet.
                  </Alert>
                )}
              </Paper>
            )}

            {/* Payments Ledger Section */}
            <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: '15px' }}>
              <Typography variant="h5" fontWeight={700} gutterBottom sx={{ fontFamily: "'Poppins', sans-serif" }}>
                Rental Payments Ledger
              </Typography>
              <Divider sx={{ my: 2 }} />

              {/* Zelle Payment Instructions */}
              <Card variant="outlined" sx={{ mb: 4, borderColor: '#e3eaf3', borderRadius: '12px', backgroundColor: '#f0f4f8' }}>
                <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <Typography variant="h5" fontWeight={700} color="#173458" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
                    <ReceiptIcon fontSize="large" /> How to Pay Your Rent
                  </Typography>
                  <Typography variant="body1" color="textSecondary" sx={{ maxWidth: '600px', mb: 3 }}>
                    Please transfer your monthly rent amount using the Zelle payment details below. 
                    Once the transfer is complete, please upload your receipt confirmation image in the table below for admin verification.
                  </Typography>
                  
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="subtitle1" fontWeight={600} color="textSecondary" gutterBottom>
                      Zelle Recipient Tag:
                    </Typography>
                    <Typography 
                      variant="h4" 
                      fontWeight={800} 
                      sx={{ 
                        display: 'inline-block',
                        backgroundColor: '#e3eaf3', 
                        color: '#173458', 
                        px: 3, 
                        py: 1.5, 
                        borderRadius: '8px',
                        border: '2px dashed #173458',
                        letterSpacing: '0.5px',
                        fontFamily: 'monospace'
                      }}
                    >
                      @hypatiansystemsllc
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Typography variant="subtitle1" fontWeight={600} color="textSecondary" sx={{ mb: 1.5 }}>
                      Scan QR Code to Pay:
                    </Typography>
                    <Box 
                      component="img" 
                      src="/api/assets/zelle_qr.png" 
                      alt="Zelle QR Code" 
                      sx={{ 
                        maxWidth: '420px', 
                        width: '100%', 
                        height: 'auto', 
                        border: '2px solid #e3eaf3', 
                        borderRadius: '12px', 
                        p: 2,
                        backgroundColor: '#ffffff',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                      }} 
                    />
                  </Box>
                </CardContent>
              </Card>

              {/* Upcoming Payments */}
              <Box sx={{ mt: 3, mb: 5 }}>
                <Typography variant="h6" fontWeight={600} gutterBottom sx={{ color: '#173458' }}>
                  Upcoming Payments
                </Typography>
                {upcomingPayments.length > 0 ? (
                  <TableContainer component={Paper} elevation={1} sx={{ mt: 2, borderRadius: '8px' }}>
                    <Table>
                      <TableHead sx={{ backgroundColor: '#173458', '& .MuiTableCell-head': { color: '#ffffff', fontWeight: 'bold' } }}>
                        <TableRow>
                          <TableCell><strong>Due Date</strong></TableCell>
                          <TableCell><strong>Amount</strong></TableCell>
                          <TableCell><strong>Status</strong></TableCell>
                          <TableCell align="center"><strong>Receipt Action</strong></TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {upcomingPayments.map((p) => (
                          <TableRow key={p.id}>
                            <TableCell>{new Date(p.due_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</TableCell>
                            <TableCell>${p.amount.toFixed(2)}</TableCell>
                            <TableCell>
                              <Chip label={getStatusLabel(p.status)} color={getStatusChipColor(p.status)} size="small" />
                            </TableCell>
                            <TableCell align="center">
                              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5 }}>
                                {p.receipt_image_url && (
                                  <IconButton 
                                    color="primary" 
                                    href={`/api${p.receipt_image_url}`} 
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title="View Uploaded Receipt"
                                  >
                                    <ReceiptIcon />
                                  </IconButton>
                                )}
                                <Button
                                  component="label"
                                  variant="outlined"
                                  size="small"
                                  startIcon={uploadingPaymentId === p.id ? <CircularProgress size={16} /> : <CloudUploadIcon />}
                                  disabled={uploadingPaymentId === p.id}
                                  sx={{ textTransform: 'none' }}
                                >
                                  {p.receipt_image_url ? 'Re-upload' : 'Upload Receipt'}
                                  <input
                                    type="file"
                                    accept="image/*,.pdf"
                                    hidden
                                    onChange={(e) => handleReceiptUpload(p.id, e)}
                                  />
                                </Button>
                              </Box>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Alert severity="success" icon={<CheckCircleIcon />} sx={{ mt: 2 }}>
                    All clear! No upcoming rent payments are due.
                  </Alert>
                )}
              </Box>

              {/* Payment History */}
              <Box sx={{ mt: 2 }}>
                <Typography variant="h6" fontWeight={600} gutterBottom sx={{ color: '#667085' }}>
                  Payment History
                </Typography>
                {pastPayments.length > 0 ? (
                  <TableContainer component={Paper} elevation={1} sx={{ mt: 2, borderRadius: '8px' }}>
                    <Table>
                      <TableHead sx={{ backgroundColor: '#173458', '& .MuiTableCell-head': { color: '#ffffff', fontWeight: 'bold' } }}>
                        <TableRow>
                          <TableCell><strong>Due Date</strong></TableCell>
                          <TableCell><strong>Amount</strong></TableCell>
                          <TableCell><strong>Date Paid</strong></TableCell>
                          <TableCell align="center"><strong>Receipt Receipt</strong></TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {pastPayments.map((p) => (
                          <TableRow key={p.id} hover>
                            <TableCell>{new Date(p.due_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</TableCell>
                            <TableCell>${p.amount.toFixed(2)}</TableCell>
                            <TableCell>{p.paid_at ? new Date(p.paid_at).toLocaleString() : 'N/A'}</TableCell>
                            <TableCell align="center">
                              {p.receipt_image_url ? (
                                <Button 
                                  variant="text" 
                                  size="small" 
                                  href={`/api${p.receipt_image_url}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  startIcon={<ReceiptIcon />}
                                  sx={{ textTransform: 'none' }}
                                >
                                  View Receipt
                                </Button>
                              ) : (
                                <Typography variant="body2" color="textSecondary" sx={{ fontStyle: 'italic' }}>
                                  Direct Pay / Checked
                                </Typography>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Typography variant="body2" color="textSecondary" sx={{ fontStyle: 'italic', mt: 2 }}>
                    No past transactions recorded.
                  </Typography>
                )}
              </Box>
            </Paper>

            {/* Notifications & Reminders Control */}
            <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: '15px' }}>
              <Typography variant="h5" fontWeight={700} gutterBottom sx={{ fontFamily: "'Poppins', sans-serif" }}>
                Reminders & Notifications
              </Typography>
              <Divider sx={{ my: 2 }} />
              
              <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Box>
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    Upcoming Payment Reminders
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                    Configure how you want to be alerted about upcoming rent payment deadlines.
                  </Typography>
                </Box>

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={emailEnabled}
                          onChange={(e) => setEmailEnabled(e.target.checked)}
                          color="primary"
                        />
                      }
                      label="Email Notifications (SES template with Zelle details)"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={smsEnabled}
                          onChange={(e) => setSmsEnabled(e.target.checked)}
                          color="primary"
                        />
                      }
                      label="SMS Notifications (AWS SNS text alerts)"
                    />
                  </Grid>
                </Grid>

                <TextField
                  label="Phone Number (SMS recipient)"
                  variant="outlined"
                  fullWidth
                  disabled={!smsEnabled}
                  placeholder="+1234567890 (include country code)"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  helperText="Required for SMS notifications. Format: +[country_code][number]"
                  sx={{ mt: 1 }}
                />

                {/* Dynamic reminder day input */}
                <FormControl fullWidth sx={{ mt: 2 }}>
                  <InputLabel id="reminder-day-label">Monthly Reminder Day</InputLabel>
                  <Select
                    labelId="reminder-day-label"
                    id="reminder-day-select"
                    value={reminderDay}
                    label="Monthly Reminder Day"
                    onChange={(e) => setReminderDay(e.target.value as number)}
                  >
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                      <MenuItem key={day} value={day}>
                        Day {day} {day === 28 ? "(Default: safe for February)" : ""} {day === 30 || day === 31 ? "(Last days of month)" : ""}
                      </MenuItem>
                    ))}
                  </Select>
                  <Typography variant="caption" color="textSecondary" sx={{ mt: 1, ml: 1.5 }}>
                    Select which day of the month you would like to receive notifications before the rent is due. We recommend day 28 to safely account for February.
                  </Typography>
                </FormControl>

                {prefsSuccess && (
                  <Alert severity="success" onClose={() => setPrefsSuccess(false)}>
                    Notification preferences saved successfully.
                  </Alert>
                )}

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSavePreferences}
                    disabled={savingPrefs || (smsEnabled && !phoneNumber.trim())}
                    startIcon={savingPrefs && <CircularProgress size={16} color="inherit" />}
                    sx={{ textTransform: 'none', px: 4 }}
                  >
                    Save Preferences
                  </Button>
                </Box>
              </Box>
            </Paper>
          </>
        )}

      </Box>
    </Container>
  );
};

export default Profile;
