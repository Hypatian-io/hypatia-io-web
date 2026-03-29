import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Paper, Avatar, Grid, Divider, Alert, CircularProgress } from '@mui/material';
import { useAuth } from '../context/AuthContext';

interface UserProfile {
  username: string;
  email: string;
  role: string;
  profile_image_url: string | null;
}

const Profile: React.FC = () => {
  const { refreshUser } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch('/api/profile');
        if (response.ok) {
          const data = await response.json();
          setProfile(data);
        } else {
          setError('Failed to load profile. Please login.');
        }
      } catch (err) {
        setError('An error occurred while fetching profile.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [refreshUser]);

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
              <Typography variant="body1">
                <strong>Email:</strong> {profile.email}
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </Container>
  );
};

export default Profile;
