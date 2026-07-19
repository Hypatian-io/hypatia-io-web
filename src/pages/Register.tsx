import React, { useState, useEffect } from 'react';
import { Container, TextField, Button, Typography, Box, Paper, Alert, Stack, FormControl, InputLabel, Select, MenuItem, CircularProgress } from '@mui/material';
import { useNavigate, useSearchParams } from 'react-router-dom';

const Register: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [dob, setDob] = useState('');
  const [propertyAddress, setPropertyAddress] = useState('');
  
  const [image, setImage] = useState<File | null>(null);
  
  const [properties, setProperties] = useState<string[]>([]);
  const [tokenValidating, setTokenValidating] = useState(true);
  const [tokenError, setTokenError] = useState<string | null>(null);
  
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const validateTokenAndLoadData = async () => {
      if (!token) {
        setTokenError('Registration is invite-only. A valid invite link from an administrator is required.');
        setTokenValidating(false);
        return;
      }

      try {
        // 1. Validate Invite Token
        const tokenRes = await fetch(`/api/invites/validate?token=${token}`);
        const tokenData = await tokenRes.json();
        if (tokenRes.ok && tokenData.valid) {
          setEmail(tokenData.email);
          
          // 2. Load Properties list
          const propsRes = await fetch('/api/properties');
          if (propsRes.ok) {
            const propsData = await propsRes.json();
            setProperties(propsData);
          }
        } else {
          setTokenError(tokenData.error || 'The invitation link is invalid, expired, or has already been used.');
        }
      } catch (err) {
        setTokenError('An error occurred while validating the invitation link.');
      } finally {
        setTokenValidating(false);
      }
    };

    validateTokenAndLoadData();
  }, [token]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!token) {
      setError('An invitation token is required.');
      return;
    }

    const formData = new FormData();
    formData.append('username', username);
    formData.append('email', email);
    formData.append('password', password);
    formData.append('first_name', firstName);
    formData.append('last_name', lastName);
    formData.append('phone_number', phoneNumber);
    formData.append('dob', dob);
    formData.append('property_address', propertyAddress);
    formData.append('token', token);
    
    if (image) {
      formData.append('profile_image', image);
    }

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setSuccess('Registration successful! You can now log in.');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        const data = await response.json();
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      setError('An error occurred during registration');
    }
  };

  if (tokenValidating) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <CircularProgress size={50} sx={{ mb: 2 }} />
        <Typography variant="body1" color="textSecondary">
          Validating invitation link...
        </Typography>
      </Box>
    );
  }

  if (tokenError) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8 }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: '15px', borderTop: '4px solid #d32f2f' }}>
          <Typography component="h1" variant="h5" fontWeight={700} color="error" gutterBottom sx={{ fontFamily: "'Poppins', sans-serif" }}>
            Access Denied
          </Typography>
          <Alert severity="error" sx={{ my: 2 }}>
            {tokenError}
          </Alert>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            To register as a tenant on this platform, you must use the secure link contained in the email invitation sent by your property manager.
          </Typography>
          <Button fullWidth variant="contained" onClick={() => navigate('/login')}>
            Back to Login
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 6, mb: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: '15px' }}>
          <Typography component="h1" variant="h4" fontWeight={700} gutterBottom align="center" sx={{ fontFamily: "'Poppins', sans-serif", mb: 3 }}>
            Tenant Registration
          </Typography>
          {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}
          
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address (Prefilled from Invite)"
              name="email"
              type="email"
              disabled
              value={email}
            />
            
            <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
              <TextField
                required
                fullWidth
                id="firstName"
                label="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <TextField
                required
                fullWidth
                id="lastName"
                label="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </Stack>

            <TextField
              margin="normal"
              required
              fullWidth
              id="username"
              label="Select Username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <Stack direction="row" spacing={2} sx={{ mt: 1, mb: 1 }}>
              <TextField
                required
                fullWidth
                id="phoneNumber"
                label="Phone Number"
                placeholder="+19293546684"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                helperText="For SMS reminder notifications"
              />
              <TextField
                required
                fullWidth
                id="dob"
                label="Date of Birth"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
            </Stack>

            <FormControl fullWidth required sx={{ mt: 2, mb: 1 }}>
              <InputLabel id="property-address-label">Select Your Rental Property</InputLabel>
              <Select
                labelId="property-address-label"
                id="propertyAddress"
                value={propertyAddress}
                label="Select Your Rental Property"
                onChange={(e) => setPropertyAddress(e.target.value)}
              >
                {properties.map((addr) => (
                  <MenuItem key={addr} value={addr}>
                    {addr}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Create Password"
              type="password"
              id="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 3, mb: 1 }}>
              <Button
                variant="outlined"
                component="label"
                sx={{ fontWeight: 600, textTransform: 'none' }}
              >
                Upload Profile Photo
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </Button>
              <Typography variant="body2" color="textSecondary">
                {image ? image.name : 'No photo uploaded'}
              </Typography>
            </Stack>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 4, mb: 2, fontWeight: 700, textTransform: 'none' }}
            >
              Complete Registration
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Register;
