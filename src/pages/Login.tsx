import React, { useState, useEffect } from 'react';
import { Container, TextField, Button, Typography, Box, Paper, Alert, InputAdornment, IconButton, FormControlLabel, Checkbox, CircularProgress } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const savedUsername = localStorage.getItem('remembered_username');
    if (savedUsername) {
      setUsername(savedUsername);
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const authHeader = 'Basic ' + btoa(`${username}:${password}`);

    try {
      const response = await fetch(`/api/login?remember_me=${rememberMe}`, {
        method: 'POST',
        headers: {
          'Authorization': authHeader,
        },
      });

      if (response.ok) {
        const data = await response.json();
        
        if (rememberMe) {
          localStorage.setItem('remembered_username', username);
        } else {
          localStorage.removeItem('remembered_username');
        }

        // Programmatically prompt Google Password Manager / Credential Management API to save credentials
        if (typeof (window as any).PasswordCredential !== 'undefined' && navigator.credentials) {
          try {
            const cred = new (window as any).PasswordCredential({
              id: username,
              password: password,
              name: username,
            });
            await navigator.credentials.store(cred);
          } catch (credErr) {
            console.debug('Credential store not supported or skipped:', credErr);
          }
        }

        login({ username: data.session_user, role: data.role });

        // Full browser navigation ensures Chrome's password manager detects successful login
        const targetUrl = data.role === 'corporate_user' ? '/corporate' : '/profile';
        window.location.href = targetUrl;
      } else {
        const data = await response.json();
        setError(data.error || 'Login failed');
        setLoading(false);
      }
    } catch (err) {
      setError('An error occurred during login');
      setLoading(false);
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
          <Box
            component="form"
            id="login-form"
            method="post"
            action="/api/login"
            autoComplete="on"
            onSubmit={handleSubmit}
            sx={{ mt: 1, width: '100%' }}
          >
            <TextField
              margin="normal"
              required
              fullWidth
              id="username"
              label="Username"
              name="username"
              autoComplete="username"
              inputProps={{
                autoComplete: 'username',
                autoCapitalize: 'none',
                autoCorrect: 'off',
                spellCheck: 'false',
              }}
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
              type={showPassword ? 'text' : 'password'}
              id="password"
              autoComplete="current-password"
              inputProps={{
                autoComplete: 'current-password',
              }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      tabIndex={-1}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  color="primary"
                />
              }
              label="Remember me"
              sx={{ mt: 1, width: '100%', textAlign: 'left', display: 'flex', justifyContent: 'flex-start' }}
            />
            <Button
              type="submit"
              id="login-submit-button"
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
              sx={{ mt: 3, mb: 2, fontWeight: 700 }}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </Button>
            <Button
              type="button"
              fullWidth
              variant="text"
              onClick={() => navigate('/register')}
              sx={{ fontWeight: 600 }}
            >
              Don't have an account? Sign Up
            </Button>
            <Button
              type="button"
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
