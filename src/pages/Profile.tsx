import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Paper, Avatar, Grid, Divider, Alert, CircularProgress, FormControlLabel, Switch, Button } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import { useAuth } from '../context/AuthContext';

interface UserProfile {
  username: string;
  email: string;
  role: string;
  profile_image_url: string | null;
}

interface RentalStatus {
  rent_notifications_enabled: boolean;
  rental_contract_url: string | null;
  rental_contract_filename: string | null;
}

const Profile: React.FC = () => {
  const { refreshUser } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [rental, setRental] = useState<RentalStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingNotifications, setUpdatingNotifications] = useState(false);

  useEffect(() => {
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
        }
      } catch (err) {
        setError('An error occurred while fetching data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [refreshUser]);

  const handleToggleNotifications = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!rental) return;
    const checked = event.target.checked;
    setUpdatingNotifications(true);
    try {
      const response = await fetch('/api/rental/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: checked })
      });
      if (response.ok) {
        const data = await response.json();
        setRental({ ...rental, rent_notifications_enabled: data.rent_notifications_enabled });
      } else {
        console.error('Failed to update notification settings');
      }
    } catch (err) {
      console.error('Error updating notification settings', err);
    } finally {
      setUpdatingNotifications(false);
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

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: '15px', mb: 4 }}>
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
              <Typography variant="body1">
                <strong>Email:</strong> {profile.email}
              </Typography>
            </Grid>
          </Grid>
        </Paper>

        {/* Customer Rental Section */}
        {rental && (
          <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: '15px' }}>
            <Typography variant="h5" fontWeight={700} gutterBottom sx={{ fontFamily: "'Poppins', sans-serif" }}>
              My Rental Preferences & Documents
            </Typography>
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ mt: 2, mb: 4 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Email Notifications
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                Opt-in or opt-out of automatic email notifications reminding you of upcoming rent deadlines.
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={rental.rent_notifications_enabled}
                    onChange={handleToggleNotifications}
                    disabled={updatingNotifications}
                    color="primary"
                  />
                }
                label={rental.rent_notifications_enabled ? "Rent reminders enabled" : "Rent reminders disabled"}
              />
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Rental Lease Agreement
              </Typography>
              {rental.rental_contract_url ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                  <DescriptionIcon color="primary" sx={{ fontSize: 40 }} />
                  <Box>
                    <Typography variant="body1" fontWeight={500}>
                      Lease Agreement Contract
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 1.5 }}>
                      Uploaded by the property manager.
                    </Typography>
                    <Button 
                      variant="contained" 
                      color="primary"
                      href={`/api${rental.rental_contract_url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ textTransform: 'none' }}
                    >
                      Download Agreement (PDF)
                    </Button>
                  </Box>
                </Box>
              ) : (
                <Alert severity="info" sx={{ mt: 2 }}>
                  No active rental contract PDF has been uploaded by the admin for your account yet.
                </Alert>
              )}
            </Box>
          </Paper>
        )}
      </Box>
    </Container>
  );
};

export default Profile;
