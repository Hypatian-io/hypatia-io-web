import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Alert, CircularProgress, Switch, Button, IconButton } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DownloadIcon from '@mui/icons-material/Download';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface UserData {
  id: number;
  username: string;
  email: string;
  role: string;
  rent_notifications_enabled: boolean;
  rental_contract_path: string | null;
}

const CorporateUsers: React.FC = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<number | null>(null); // tracks user ID being updated
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.role !== 'corporate_user') {
      navigate('/profile');
      return;
    }

    const fetchUsers = async () => {
      try {
        const response = await fetch('/api/admin/rental/users');
        if (response.ok) {
          const data = await response.json();
          setUsers(data);
        } else {
          const data = await response.json();
          setError(data.error || 'Failed to load users');
        }
      } catch (err) {
        setError('An error occurred while fetching users');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [user, navigate]);

  const handleToggleNotifications = async (userId: number, currentStatus: boolean) => {
    setActionLoading(userId);
    try {
      const response = await fetch(`/api/admin/users/${userId}/notifications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: !currentStatus })
      });
      if (response.ok) {
        setUsers(users.map(u => u.id === userId ? { ...u, rent_notifications_enabled: !currentStatus } : u));
      } else {
        alert('Failed to update notification settings');
      }
    } catch (err) {
      console.error('Error toggling notifications', err);
    } finally {
      setActionLoading(null);
    }
  };

  const handleFileChange = async (userId: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    const file = files[0];
    setActionLoading(userId);
    
    const formData = new FormData();
    formData.append('contract', file);

    try {
      const response = await fetch(`/api/admin/users/${userId}/contract`, {
        method: 'POST',
        body: formData
      });
      if (response.ok) {
        const data = await response.json();
        setUsers(users.map(u => u.id === userId ? { ...u, rental_contract_path: data.rental_contract_path } : u));
        alert(`Contract uploaded successfully for user.`);
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to upload contract');
      }
    } catch (err) {
      console.error('Error uploading contract', err);
      alert('An error occurred during file upload');
    } finally {
      setActionLoading(null);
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
      <Container maxWidth="md" sx={{ mt: 8 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 8 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom sx={{ fontFamily: "'Poppins', sans-serif" }}>
          Rental & Tenant User Management
        </Typography>
        <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
          Admin control dashboard to manage rent notifications and upload legal lease agreements per tenant.
        </Typography>
        <TableContainer component={Paper} sx={{ borderRadius: '15px', mt: 4, boxShadow: 3 }}>
          <Table>
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Username</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Role</strong></TableCell>
                <TableCell align="center"><strong>Rent Reminders</strong></TableCell>
                <TableCell align="center"><strong>Lease Contract</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id} hover>
                  <TableCell>{u.id}</TableCell>
                  <TableCell>{u.username}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{u.role.replace('_', ' ')}</TableCell>
                  <TableCell align="center">
                    <Switch
                      checked={u.rent_notifications_enabled}
                      onChange={() => handleToggleNotifications(u.id, u.rent_notifications_enabled)}
                      disabled={actionLoading === u.id}
                      color="primary"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5 }}>
                      {u.rental_contract_path ? (
                        <IconButton 
                          color="primary" 
                          href={`/api/uploads/contracts/${u.rental_contract_path}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Download Contract PDF"
                        >
                          <DownloadIcon />
                        </IconButton>
                      ) : (
                        <Typography variant="body2" color="textSecondary" sx={{ fontStyle: 'italic' }}>
                          No file
                        </Typography>
                      )}
                      
                      <Button
                        component="label"
                        variant="outlined"
                        size="small"
                        startIcon={actionLoading === u.id ? <CircularProgress size={16} /> : <CloudUploadIcon />}
                        disabled={actionLoading === u.id}
                        sx={{ textTransform: 'none' }}
                      >
                        Upload
                        <input
                          type="file"
                          accept=".pdf"
                          hidden
                          onChange={(e) => handleFileChange(u.id, e)}
                        />
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Container>
  );
};

export default CorporateUsers;
