import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Paper, Alert } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const authHeader = 'Basic ' + btoa(`${username}:${password}`);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Authorization': authHeader,
        },
      });

      if (response.ok) {
        const data = await response.json();
        login({ username: data.session_user, role: data.role });
        if (data.role === 'corporate_user') {
          navigate('/corporate');
        } else {
          navigate('/profile');
        }
      } else {
        const data = await response.json();
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred during login');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: '15px' }}>
          <Typography component="h1" variant="h4" fontWeight={700} gutterBottom align="center" sx={{ fontFamily: "'Poppins', sans-serif" }}>
            Login to Hypatian Cloud
          </Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="username"
              label="Username"
              name="username"
              autoComplete="username"
              autoFocus
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 3, mb: 2, fontWeight: 700 }}
            >
              Sign In
            </Button>
            <Button
              fullWidth
              variant="text"
              onClick={() => navigate('/register')}
              sx={{ fontWeight: 600 }}
            >
              Don't have an account? Sign Up
            </Button>
            <Button
              fullWidth
              variant="text"
              onClick={() => navigate('/forgot-password')}
              sx={{ fontWeight: 600, mt: 0.5, textTransform: 'none' }}
            >
              Forgot Password?
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;
