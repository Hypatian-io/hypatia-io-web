import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Alert, CircularProgress, Switch, Button, IconButton, TextField, Grid, Card, CardContent, FormControl, InputLabel, Select, MenuItem, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DownloadIcon from '@mui/icons-material/Download';
import CheckIcon from '@mui/icons-material/Check';
import ClearIcon from '@mui/icons-material/Clear';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import ReceiptIcon from '@mui/icons-material/Receipt';
import SaveIcon from '@mui/icons-material/Save';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { logEvent } from '../utils/logger';

interface UserData {
  id: number;
  username: string;
  email: string;
  role: string;
  rent_notifications_enabled: boolean;
  sms_notifications_enabled: boolean;
  phone_number: string;
  property_address: string;
  property_id: number | null;
  rent_amount: number;
  lease_expiry_date: string | null;
  reminder_day_of_month: number;
  rental_contract_path: string | null;
}

interface PaymentData {
  id: number;
  user_id: number;
  username: string;
  amount: number;
  due_date: string;
  status: string;
  receipt_image_url: string | null;
  paid_at: string | null;
}

const CorporateUsers: React.FC = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState<UserData[]>([]);
  const [payments, setPayments] = useState<PaymentData[]>([]);
  const [invites, setInvites] = useState<{ id: number, email: string, token: string, expires_at: string, used: boolean, created_at: string, property_address?: string }[]>([]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [sendingInvite, setSendingInvite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [alertInfo, setAlertInfo] = useState<{ severity: 'success' | 'error' | 'info' | 'warning', message: string } | null>(null);
  const [properties, setProperties] = useState<{ id: number, address: string }[]>([]);
  const [newPropAddress, setNewPropAddress] = useState('');
  const [addingProp, setAddingProp] = useState(false);
  const [selectedPropId, setSelectedPropId] = useState<number | ''>('');
  
  // Global Dialog Modal states
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogMessage, setDialogMessage] = useState('');
  const [dialogSeverity, setDialogSeverity] = useState<'success' | 'error' | 'info'>('info');
  
  // Action tracking
  const [actionLoading, setActionLoading] = useState<number | null>(null); // user ID or payment ID
  
  // Local edit states for user grid
  const [phoneState, setPhoneState] = useState<{ [key: number]: string }>({});
  const [propertyIdState, setPropertyIdState] = useState<{ [key: number]: number | '' }>({});
  const [rentState, setRentState] = useState<{ [key: number]: string }>({});
  const [expiryState, setExpiryState] = useState<{ [key: number]: string }>({});
  const [reminderDayState, setReminderDayState] = useState<{ [key: number]: number }>({});
  
  // Create payment form state
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [paymentAmount, setPaymentAmount] = useState<string>('1800.00');
  const [paymentDueDate, setPaymentDueDate] = useState<string>('');

  const navigate = useNavigate();

  const loadData = async () => {
    try {
      // Fetch Users
      const usersRes = await fetch('/api/admin/rental/users');
      if (!usersRes.ok) {
        const data = await usersRes.json();
        setError(data.error || 'Failed to load users');
        setLoading(false);
        return;
      }
      const usersData = await usersRes.json();
      setUsers(usersData);

      // Initialize editing states
      const phones: { [key: number]: string } = {};
      const propIds: { [key: number]: number | '' } = {};
      const rents: { [key: number]: string } = {};
      const expiries: { [key: number]: string } = {};
      const reminderDays: { [key: number]: number } = {};

      usersData.forEach((u: UserData) => {
        phones[u.id] = u.phone_number || '';
        propIds[u.id] = u.property_id || '';
        rents[u.id] = u.rent_amount ? u.rent_amount.toString() : '0';
        expiries[u.id] = u.lease_expiry_date || '';
        reminderDays[u.id] = u.reminder_day_of_month || 28;
      });

      setPhoneState(phones);
      setPropertyIdState(propIds);
      setRentState(rents);
      setExpiryState(expiries);
      setReminderDayState(reminderDays);

      // Fetch Payments
      const paymentsRes = await fetch('/api/admin/rental/payments');
      if (paymentsRes.ok) {
        const paymentsData = await paymentsRes.json();
        setPayments(paymentsData);
      }

      // Fetch Invites
      const invitesRes = await fetch('/api/admin/invites');
      if (invitesRes.ok) {
        const invitesData = await invitesRes.json();
        setInvites(invitesData);
      }

      // Fetch Properties
      const propsRes = await fetch('/api/properties');
      if (propsRes.ok) {
        const propsData = await propsRes.json();
        setProperties(propsData);
      }
    } catch (err) {
      setError('An error occurred while fetching data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role !== 'corporate_user') {
      navigate('/profile');
      return;
    }

    loadData();
  }, [user, navigate]);

  const handleSaveNotifications = async (userId: number, emailVal: boolean, smsVal: boolean) => {
    setActionLoading(userId);
    const phoneVal = phoneState[userId] || '';
    const propertyIdVal = propertyIdState[userId] || '';
    const rentVal = parseFloat(rentState[userId] || '0');
    const expiryVal = expiryState[userId] || '';
    const reminderDayVal = reminderDayState[userId] || 28;

    try {
      const response = await fetch(`/api/admin/users/${userId}/notifications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email_enabled: emailVal,
          sms_enabled: smsVal,
          phone_number: phoneVal,
          property_id: propertyIdVal,
          rent_amount: rentVal,
          lease_expiry_date: expiryVal,
          reminder_day_of_month: reminderDayVal
        })
      });
      if (response.ok) {
        setDialogTitle('Success');
        setDialogMessage('Tenant preferences and property updates have been saved successfully.');
        setDialogSeverity('success');
        setDialogOpen(true);
        logEvent('info', `Saved notifications for tenant ID: ${userId}`);
        loadData();
      } else {
        const data = await response.json();
        const errMsg = data.error || 'Failed to update tenant settings.';
        setDialogTitle('Error');
        setDialogMessage(errMsg);
        setDialogSeverity('error');
        setDialogOpen(true);
        logEvent('error', `Failed to save notifications for tenant ID: ${userId}: ${errMsg}`);
      }
    } catch (err: any) {
      console.error('Error saving tenant details', err);
      setDialogTitle('Error');
      setDialogMessage('An unexpected error occurred while saving tenant details.');
      setDialogSeverity('error');
      setDialogOpen(true);
      logEvent('error', `Exception saving notifications for tenant ID: ${userId}`, { error: err.message });
    } finally {
      setActionLoading(null);
    }
  };

  const handleTriggerTestNotification = async (userId: number) => {
    setActionLoading(userId);
    try {
      const response = await fetch(`/api/admin/users/${userId}/test-notification`, {
        method: 'POST'
      });
      if (response.ok) {
        const data = await response.json();
        const results = data.results;
        const msg = `Test reminders sent! Email Status: ${results.email}, SMS Status: ${results.sms}`;
        setDialogTitle('Success');
        setDialogMessage(msg);
        setDialogSeverity('success');
        setDialogOpen(true);
        logEvent('info', `Sent test notifications for user ID: ${userId} - Email: ${results.email}, SMS: ${results.sms}`);
      } else {
        const data = await response.json();
        const errMsg = data.error || 'Failed to send test notification.';
        setDialogTitle('Error');
        setDialogMessage(errMsg);
        setDialogSeverity('error');
        setDialogOpen(true);
        logEvent('error', `Failed to send test notification for user ID: ${userId}: ${errMsg}`);
      }
    } catch (err: any) {
      console.error('Error sending test notification', err);
      setDialogTitle('Error');
      setDialogMessage('An unexpected error occurred while sending test notification.');
      setDialogSeverity('error');
      setDialogOpen(true);
      logEvent('error', `Exception sending test notification for user ID: ${userId}`, { error: err.message });
    } finally {
      setActionLoading(null);
    }
  };

  const handleContractUpload = async (userId: number, event: React.ChangeEvent<HTMLInputElement>) => {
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
        setDialogTitle('Success');
        setDialogMessage('Contract PDF uploaded successfully.');
        setDialogSeverity('success');
        setDialogOpen(true);
        logEvent('info', `Uploaded lease contract for user ID: ${userId}, filename: ${file.name}`);
        loadData();
      } else {
        const data = await response.json();
        const errMsg = data.error || 'Failed to upload contract.';
        setDialogTitle('Error');
        setDialogMessage(errMsg);
        setDialogSeverity('error');
        setDialogOpen(true);
        logEvent('error', `Failed to upload contract for user ID: ${userId}: ${errMsg}`);
      }
    } catch (err: any) {
      console.error('Error uploading contract', err);
      setDialogTitle('Error');
      setDialogMessage('An unexpected error occurred during file upload.');
      setDialogSeverity('error');
      setDialogOpen(true);
      logEvent('error', `Exception uploading contract for user ID: ${userId}`, { error: err.message });
    } finally {
      setActionLoading(null);
    }
  };

  const handleCreatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserId || !paymentAmount || !paymentDueDate) {
      setDialogTitle('Warning');
      setDialogMessage('Please fill out all billing details.');
      setDialogSeverity('info');
      setDialogOpen(true);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('/api/admin/rental/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: parseInt(selectedUserId),
          amount: parseFloat(paymentAmount),
          due_date: paymentDueDate
        })
      });
      if (response.ok) {
        setDialogTitle('Success');
        setDialogMessage('Rental invoice scheduled successfully.');
        setDialogSeverity('success');
        setDialogOpen(true);
        logEvent('info', `Created rental invoice for tenant ID: ${selectedUserId}, amount: ${paymentAmount}, due: ${paymentDueDate}`);
        setSelectedUserId('');
        setPaymentDueDate('');
        loadData();
      } else {
        const data = await response.json();
        const errMsg = data.error || 'Failed to schedule payment.';
        setDialogTitle('Error');
        setDialogMessage(errMsg);
        setDialogSeverity('error');
        setDialogOpen(true);
        logEvent('error', `Failed to create invoice for tenant ID: ${selectedUserId}: ${errMsg}`);
        setLoading(false);
      }
    } catch (err: any) {
      console.error('Error creating payment', err);
      setDialogTitle('Error');
      setDialogMessage('An unexpected error occurred while scheduling payment.');
      setDialogSeverity('error');
      setDialogOpen(true);
      logEvent('error', `Exception creating invoice for tenant ID: ${selectedUserId}`, { error: err.message });
      setLoading(false);
    }
  };

  const handleVerifyPayment = async (paymentId: number, status: string) => {
    setActionLoading(paymentId);
    try {
      const response = await fetch(`/api/admin/rental/payments/${paymentId}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (response.ok) {
        setDialogTitle('Success');
        setDialogMessage(`Payment status updated to ${status}.`);
        setDialogSeverity('success');
        setDialogOpen(true);
        logEvent('info', `Verified payment ID: ${paymentId} as ${status}`);
        loadData();
      } else {
        const data = await response.json();
        const errMsg = data.error || 'Failed to update verification status.';
        setDialogTitle('Error');
        setDialogMessage(errMsg);
        setDialogSeverity('error');
        setDialogOpen(true);
        logEvent('error', `Failed to verify payment ID: ${paymentId}: ${errMsg}`);
      }
    } catch (err: any) {
      console.error('Error verifying payment', err);
      setDialogTitle('Error');
      setDialogMessage('An unexpected error occurred while updating verification status.');
      setDialogSeverity('error');
      setDialogOpen(true);
      logEvent('error', `Exception verifying payment ID: ${paymentId}`, { error: err.message });
    } finally {
      setActionLoading(null);
    }
  };

  const handleTriggerReminder = async (paymentId: number) => {
    setActionLoading(paymentId);
    try {
      const response = await fetch(`/api/admin/rental/payments/${paymentId}/remind`, {
        method: 'POST'
      });
      if (response.ok) {
        const data = await response.json();
        const results = data.results;
        const msg = `Reminders triggered! Email Status: ${results.email}, SMS Status: ${results.sms}`;
        setDialogTitle('Success');
        setDialogMessage(msg);
        setDialogSeverity('success');
        setDialogOpen(true);
        logEvent('info', `Triggered billing reminder for payment ID: ${paymentId} - Email: ${results.email}, SMS: ${results.sms}`);
      } else {
        const data = await response.json();
        const errMsg = data.error || 'Failed to dispatch reminders.';
        setDialogTitle('Error');
        setDialogMessage(errMsg);
        setDialogSeverity('error');
        setDialogOpen(true);
        logEvent('error', `Failed to trigger billing reminder for payment ID: ${paymentId}: ${errMsg}`);
      }
    } catch (err: any) {
      console.error('Error triggering reminders', err);
      setDialogTitle('Error');
      setDialogMessage('An unexpected error occurred while triggering reminders.');
      setDialogSeverity('error');
      setDialogOpen(true);
      logEvent('error', `Exception triggering billing reminder for payment ID: ${paymentId}`, { error: err.message });
    } finally {
      setActionLoading(null);
    }
  };

  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail || !selectedPropId) {
      setDialogTitle('Warning');
      setDialogMessage('Please provide both email and property selection.');
      setDialogSeverity('info');
      setDialogOpen(true);
      return;
    }
    setSendingInvite(true);
    try {
      const response = await fetch('/api/admin/invites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: inviteEmail, property_id: selectedPropId })
      });
      if (response.ok) {
        setDialogTitle('Success');
        setDialogMessage(`Invite generated and emailed to ${inviteEmail}!`);
        setDialogSeverity('success');
        setDialogOpen(true);
        logEvent('info', `Successfully sent invite to ${inviteEmail} for property ID: ${selectedPropId}`);
        setInviteEmail('');
        setSelectedPropId('');
        // Reload invites list
        const invitesRes = await fetch('/api/admin/invites');
        if (invitesRes.ok) {
          setInvites(await invitesRes.json());
        }
      } else {
        const data = await response.json();
        const errMsg = data.error || 'Failed to send invite.';
        setDialogTitle('Error');
        setDialogMessage(errMsg);
        setDialogSeverity('error');
        setDialogOpen(true);
        logEvent('error', `Failed to send invite to ${inviteEmail}: ${errMsg}`);
      }
    } catch (err: any) {
      setDialogTitle('Error');
      setDialogMessage('An error occurred while generating invite.');
      setDialogSeverity('error');
      setDialogOpen(true);
      logEvent('error', `Exception sending invite to ${inviteEmail}`, { error: err.message });
    } finally {
      setSendingInvite(false);
    }
  };

  const handleAddProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPropAddress.trim()) return;
    setAddingProp(true);
    try {
      const response = await fetch('/api/admin/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: newPropAddress })
      });
      if (response.ok) {
        const data = await response.json();
        setDialogTitle('Success');
        setDialogMessage(`Property added successfully!\nStandardized Address: ${data.address}`);
        setDialogSeverity('success');
        setDialogOpen(true);
        logEvent('info', `Added property: ${data.address} (ID: ${data.id})`);
        setNewPropAddress('');
        // Reload properties
        const propsRes = await fetch('/api/properties');
        if (propsRes.ok) {
          setProperties(await propsRes.json());
        }
      } else {
        const data = await response.json();
        const errMsg = data.error || 'Failed to add property.';
        setDialogTitle('Error');
        setDialogMessage(errMsg);
        setDialogSeverity('error');
        setDialogOpen(true);
        logEvent('error', `Failed to add property "${newPropAddress}": ${errMsg}`);
      }
    } catch (err: any) {
      setDialogTitle('Error');
      setDialogMessage('An error occurred while adding property.');
      setDialogSeverity('error');
      setDialogOpen(true);
      logEvent('error', `Exception adding property "${newPropAddress}"`, { error: err.message });
    } finally {
      setAddingProp(false);
    }
  };

  const handleDeleteProperty = async (propId: number) => {
    setActionLoading(propId);
    try {
      const response = await fetch(`/api/admin/properties/${propId}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setDialogTitle('Success');
        setDialogMessage('Property deleted successfully!');
        setDialogSeverity('success');
        setDialogOpen(true);
        logEvent('info', `Deleted property ID: ${propId}`);
        // Reload properties
        const propsRes = await fetch('/api/properties');
        if (propsRes.ok) {
          setProperties(await propsRes.json());
        }
      } else {
        const data = await response.json();
        const errMsg = data.error || 'Failed to delete property.';
        setDialogTitle('Error');
        setDialogMessage(errMsg);
        setDialogSeverity('error');
        setDialogOpen(true);
        logEvent('error', `Failed to delete property ID: ${propId}: ${errMsg}`);
      }
    } catch (err: any) {
      setDialogTitle('Error');
      setDialogMessage('An error occurred while deleting property.');
      setDialogSeverity('error');
      setDialogOpen(true);
      logEvent('error', `Exception deleting property ID: ${propId}`, { error: err.message });
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PAID':
        return '#2e7d32'; // green
      case 'PENDING_VERIFICATION':
        return '#ed6c02'; // orange
      default:
        return '#d32f2f'; // red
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
    <Container maxWidth="lg" sx={{ mb: 8 }}>
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
        
        {alertInfo && (
          <Alert 
            severity={alertInfo.severity} 
            onClose={() => setAlertInfo(null)}
            sx={{ mb: -3 }}
          >
            {alertInfo.message}
          </Alert>
        )}

        {/* Title */}
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom sx={{ fontFamily: "'Poppins', sans-serif" }}>
            Rental & Tenant User Management
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Property manager admin portal to manage tenant lease terms, notifications, lease documents, and payment verifications.
          </Typography>
        </Box>

        {/* Tenant Configuration List */}
        <Paper elevation={3} sx={{ p: 4, borderRadius: '15px', boxShadow: 3 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Tenants List & Notification Preferences
          </Typography>
          <TableContainer sx={{ mt: 2 }}>
            <Table size="small">
              <TableHead sx={{ backgroundColor: '#173458', '& .MuiTableCell-head': { color: '#ffffff', fontWeight: 'bold' } }}>
                <TableRow>
                  <TableCell><strong>Tenant / Email</strong></TableCell>
                  <TableCell><strong>Property Address</strong></TableCell>
                  <TableCell><strong>Monthly Rent</strong></TableCell>
                  <TableCell><strong>Lease Expiry</strong></TableCell>
                  <TableCell><strong>Email</strong></TableCell>
                  <TableCell><strong>SMS</strong></TableCell>
                  <TableCell><strong>Phone Number</strong></TableCell>
                  <TableCell><strong>Day</strong></TableCell>
                  <TableCell align="center"><strong>Contract</strong></TableCell>
                  <TableCell align="center"><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id} hover>
                    {/* Username & Email */}
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>{u.username}</Typography>
                      <Typography variant="caption" color="textSecondary">{u.email}</Typography>
                    </TableCell>

                    {/* Property Address */}
                    <TableCell>
                      <FormControl size="small" sx={{ width: '180px' }}>
                        <Select
                          value={propertyIdState[u.id] || ''}
                          onChange={(e) => setPropertyIdState({ ...propertyIdState, [u.id]: e.target.value as number })}
                        >
                          <MenuItem value="">
                            <em>Unassigned</em>
                          </MenuItem>
                          {properties.map((p) => (
                            <MenuItem key={p.id} value={p.id}>
                              {p.address}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </TableCell>

                    {/* Rent Amount */}
                    <TableCell>
                      <TextField
                        size="small"
                        variant="outlined"
                        type="number"
                        value={rentState[u.id] || '0'}
                        onChange={(e) => setRentState({ ...rentState, [u.id]: e.target.value })}
                        sx={{ width: '80px' }}
                      />
                    </TableCell>

                    {/* Lease Expiry */}
                    <TableCell>
                      <TextField
                        size="small"
                        variant="outlined"
                        type="date"
                        value={expiryState[u.id] || ''}
                        onChange={(e) => setExpiryState({ ...expiryState, [u.id]: e.target.value })}
                        sx={{ width: '130px' }}
                        InputLabelProps={{ shrink: true }}
                      />
                    </TableCell>
                    
                    {/* Email Alerts Toggle */}
                    <TableCell>
                      <Switch
                        checked={u.rent_notifications_enabled}
                        onChange={(e) => {
                          const updated = users.map(userItem => userItem.id === u.id ? { ...userItem, rent_notifications_enabled: e.target.checked } : userItem);
                          setUsers(updated);
                        }}
                        disabled={actionLoading === u.id}
                      />
                    </TableCell>

                    {/* SMS Alerts Toggle */}
                    <TableCell>
                      <Switch
                        checked={u.sms_notifications_enabled}
                        onChange={(e) => {
                          const updated = users.map(userItem => userItem.id === u.id ? { ...userItem, sms_notifications_enabled: e.target.checked } : userItem);
                          setUsers(updated);
                        }}
                        disabled={actionLoading === u.id}
                      />
                    </TableCell>

                    {/* Phone Input */}
                    <TableCell>
                      <TextField
                        size="small"
                        placeholder="+1234567890"
                        value={phoneState[u.id] || ''}
                        disabled={!u.sms_notifications_enabled}
                        onChange={(e) => setPhoneState({ ...phoneState, [u.id]: e.target.value })}
                        sx={{ width: '120px' }}
                      />
                    </TableCell>

                    {/* Reminder Day of Month */}
                    <TableCell>
                      <Select
                        size="small"
                        value={reminderDayState[u.id] || 28}
                        onChange={(e) => setReminderDayState({ ...reminderDayState, [u.id]: e.target.value as number })}
                        sx={{ width: '70px' }}
                      >
                        {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                          <MenuItem key={day} value={day}>{day}</MenuItem>
                        ))}
                      </Select>
                    </TableCell>

                    {/* Contract PDF uploads */}
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                        {u.rental_contract_path ? (
                          <IconButton 
                            color="primary" 
                            size="small"
                            href={`/api/uploads/contracts/${u.rental_contract_path}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <DownloadIcon fontSize="small" />
                          </IconButton>
                        ) : (
                          <Typography variant="caption" color="textSecondary" sx={{ fontStyle: 'italic' }}>
                            None
                          </Typography>
                        )}
                        <Button
                          component="label"
                          variant="outlined"
                          size="small"
                          disabled={actionLoading === u.id}
                          sx={{ p: 0.5, minWidth: 'auto', textTransform: 'none' }}
                        >
                          <CloudUploadIcon fontSize="small" />
                          <input
                            type="file"
                            accept=".pdf"
                            hidden
                            onChange={(e) => handleContractUpload(u.id, e)}
                          />
                        </Button>
                      </Box>
                    </TableCell>

                    {/* Actions Column */}
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                        <Button
                          variant="contained"
                          color="primary"
                          size="small"
                          onClick={() => handleSaveNotifications(u.id, u.rent_notifications_enabled, u.sms_notifications_enabled)}
                          disabled={actionLoading === u.id || (u.sms_notifications_enabled && !(phoneState[u.id] || '').trim())}
                          startIcon={<SaveIcon />}
                          sx={{ textTransform: 'none' }}
                        >
                          Save
                        </Button>
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => handleTriggerTestNotification(u.id)}
                          disabled={actionLoading === u.id}
                          startIcon={<NotificationsActiveIcon />}
                          sx={{ 
                            textTransform: 'none', 
                            borderColor: '#173458', 
                            color: '#173458', 
                            fontWeight: 600,
                            '&:hover': {
                              borderColor: '#0288d1',
                              backgroundColor: 'rgba(2, 136, 209, 0.04)',
                              color: '#0288d1'
                            }
                          }}
                        >
                          Test
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        {/* Schedule a Payment Form */}
        <Card elevation={3} sx={{ borderRadius: '15px' }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight={700} gutterBottom>
              Schedule Tenant Rent Invoice
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
              Schedule a monthly rent due date and amount for a specific tenant in the ledger.
            </Typography>
            <form onSubmit={handleCreatePayment}>
              <Grid container spacing={3} alignItems="center">
                <Grid item xs={12} sm={4}>
                  <FormControl fullWidth size="small">
                    <InputLabel id="select-tenant-label">Select Tenant</InputLabel>
                    <Select
                      labelId="select-tenant-label"
                      label="Select Tenant"
                      value={selectedUserId}
                      onChange={(e) => {
                        setSelectedUserId(e.target.value);
                        const selectedUser = users.find(u => u.id === parseInt(e.target.value));
                        if (selectedUser && selectedUser.rent_amount) {
                          setPaymentAmount(selectedUser.rent_amount.toString());
                        }
                      }}
                    >
                      {users.map(u => (
                        <MenuItem key={u.id} value={u.id}>{u.username} ({u.email})</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <TextField
                    label="Amount ($)"
                    variant="outlined"
                    size="small"
                    fullWidth
                    type="number"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={3}>
                  <TextField
                    variant="outlined"
                    size="small"
                    fullWidth
                    type="date"
                    value={paymentDueDate}
                    onChange={(e) => setPaymentDueDate(e.target.value)}
                    helperText="Due Date"
                  />
                </Grid>
                <Grid item xs={12} sm={2}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ textTransform: 'none', py: 1 }}
                  >
                    Schedule
                  </Button>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>

        {/* Global Rental Billing Ledger */}
        <Paper elevation={3} sx={{ p: 4, borderRadius: '15px' }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Global Rental Billing & Receipts Ledger
          </Typography>
          <TableContainer sx={{ mt: 2 }}>
            <Table>
              <TableHead sx={{ backgroundColor: '#173458', '& .MuiTableCell-head': { color: '#ffffff', fontWeight: 'bold' } }}>
                <TableRow>
                  <TableCell><strong>ID</strong></TableCell>
                  <TableCell><strong>Tenant</strong></TableCell>
                  <TableCell><strong>Due Date</strong></TableCell>
                  <TableCell><strong>Amount</strong></TableCell>
                  <TableCell align="center"><strong>Status</strong></TableCell>
                  <TableCell align="center"><strong>Zelle Receipt</strong></TableCell>
                  <TableCell align="center"><strong>Manual Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {payments.map((p) => (
                  <TableRow key={p.id} hover>
                    <TableCell>{p.id}</TableCell>
                    <TableCell>{p.username}</TableCell>
                    <TableCell>{new Date(p.due_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</TableCell>
                    <TableCell>${p.amount.toFixed(2)}</TableCell>
                    
                    {/* Status Badge */}
                    <TableCell align="center">
                      <span style={{ 
                        color: 'white', 
                        backgroundColor: getStatusColor(p.status), 
                        padding: '4px 10px', 
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        display: 'inline-block'
                      }}>
                        {p.status === 'PENDING_VERIFICATION' ? 'VERIFY PROOF' : p.status}
                      </span>
                    </TableCell>

                    {/* Receipt Image Link */}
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
                        <Typography variant="caption" color="textSecondary" sx={{ fontStyle: 'italic' }}>
                          No receipt uploaded
                        </Typography>
                      )}
                    </TableCell>

                    {/* Verification and Reminder Controls */}
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                        
                        {/* Verify / Approve Checkmark */}
                        <IconButton 
                          color="success" 
                          onClick={() => handleVerifyPayment(p.id, 'PAID')}
                          disabled={p.status === 'PAID' || actionLoading === p.id}
                          title="Verify / Mark Paid"
                        >
                          <CheckIcon />
                        </IconButton>

                        {/* Reject / Mark Unpaid */}
                        <IconButton 
                          color="error" 
                          onClick={() => handleVerifyPayment(p.id, 'UNPAID')}
                          disabled={p.status === 'UNPAID' || actionLoading === p.id}
                          title="Reject / Set Unpaid"
                        >
                          <ClearIcon />
                        </IconButton>

                        {/* Dispatch SES/SNS Reminders */}
                        <Button
                          variant="outlined"
                          size="small"
                          color="primary"
                          disabled={p.status === 'PAID' || actionLoading === p.id}
                          onClick={() => handleTriggerReminder(p.id)}
                          startIcon={<NotificationsActiveIcon />}
                          sx={{ textTransform: 'none' }}
                        >
                          Remind
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        {/* Tenant Invitations Portal */}
        <Paper elevation={3} sx={{ p: 4, borderRadius: '15px' }}>
          <Typography variant="h5" fontWeight={700} gutterBottom sx={{ fontFamily: "'Poppins', sans-serif" }}>
            Tenant Registration Invitations
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            Generate registration links for new tenants and send them securely via AWS SES. New tenants must register using their matching email and invitation token.
          </Typography>
          
          <Box component="form" onSubmit={handleSendInvite} sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', mb: 4 }}>
            <TextField
              required
              id="inviteEmail"
              label="Tenant Email Address"
              type="email"
              placeholder="tenant@example.com"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              sx={{ flex: '1 1 300px' }}
            />
            <FormControl required sx={{ flex: '1 1 250px' }}>
              <InputLabel id="invite-property-label">Assign Rental Property</InputLabel>
              <Select
                labelId="invite-property-label"
                id="inviteProperty"
                value={selectedPropId}
                label="Assign Rental Property"
                onChange={(e) => setSelectedPropId(e.target.value as number)}
              >
                {properties.map((p) => (
                  <MenuItem key={p.id} value={p.id}>
                    {p.address} (ID: {p.id})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={sendingInvite || !inviteEmail || !selectedPropId}
              startIcon={sendingInvite && <CircularProgress size={16} color="inherit" />}
              sx={{ height: '56px', textTransform: 'none', px: 4 }}
            >
              Send Invite
            </Button>
          </Box>

          <Typography variant="h6" fontWeight={600} gutterBottom sx={{ color: '#667085' }}>
            Invitation Log & Status
          </Typography>
          {invites.length > 0 ? (
            <TableContainer component={Paper} elevation={1} sx={{ mt: 2, borderRadius: '8px' }}>
              <Table size="small">
                <TableHead sx={{ backgroundColor: '#173458', '& .MuiTableCell-head': { color: '#ffffff', fontWeight: 'bold' } }}>
                  <TableRow>
                    <TableCell><strong>Email</strong></TableCell>
                    <TableCell><strong>Property</strong></TableCell>
                    <TableCell><strong>Invite Token</strong></TableCell>
                    <TableCell><strong>Created At</strong></TableCell>
                    <TableCell><strong>Expires At</strong></TableCell>
                    <TableCell align="center"><strong>Status</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {invites.map((inv) => (
                    <TableRow key={inv.id} hover>
                      <TableCell>{inv.email}</TableCell>
                      <TableCell>{inv.property_address || 'N/A'}</TableCell>
                      <TableCell sx={{ fontFamily: 'monospace', fontSize: '12px' }}>
                        {inv.token.substring(0, 15)}...
                        <Button 
                          size="small" 
                          variant="text" 
                          onClick={() => {
                            const link = `${window.location.origin}/register?token=${inv.token}`;
                            navigator.clipboard.writeText(link);
                            setDialogTitle('Success');
                            setDialogMessage('Invite link copied to clipboard!');
                            setDialogSeverity('success');
                            setDialogOpen(true);
                          }}
                          sx={{ ml: 1, textTransform: 'none', fontSize: '11px', p: 0 }}
                        >
                          Copy Link
                        </Button>
                      </TableCell>
                      <TableCell>{inv.created_at}</TableCell>
                      <TableCell>{inv.expires_at}</TableCell>
                      <TableCell align="center">
                        <span style={{ 
                          color: 'white', 
                          backgroundColor: inv.used ? '#2e7d32' : (new Date(inv.expires_at) < new Date() ? '#d32f2f' : '#0288d1'), 
                          padding: '3px 8px', 
                          borderRadius: '10px',
                          fontSize: '11px',
                          fontWeight: 'bold',
                          display: 'inline-block'
                        }}>
                          {inv.used ? 'REGISTERED' : (new Date(inv.expires_at) < new Date() ? 'EXPIRED' : 'PENDING')}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <Typography variant="body2" color="textSecondary" sx={{ fontStyle: 'italic', mt: 2 }}>
              No invitations sent yet.
            </Typography>
          )}
        </Paper>

        {/* Properties Management Portal */}
        <Paper elevation={3} sx={{ p: 4, borderRadius: '15px', mt: 4 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom sx={{ fontFamily: "'Poppins', sans-serif" }}>
            Properties Management
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            Add, view, and delete rental properties managed under this landlord account. Note that properties with active tenant assignments cannot be deleted.
          </Typography>

          <Box component="form" onSubmit={handleAddProperty} sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 4 }}>
            <TextField
              required
              id="newPropAddress"
              label="New Property Address"
              placeholder="e.g. 101 California St, San Francisco, CA"
              value={newPropAddress}
              onChange={(e) => setNewPropAddress(e.target.value)}
              sx={{ flexGrow: 1 }}
            />
            <Button
              type="submit"
              variant="contained"
              color="success"
              disabled={addingProp || !newPropAddress.trim()}
              startIcon={addingProp && <CircularProgress size={16} color="inherit" />}
              sx={{ height: '56px', textTransform: 'none', px: 4 }}
            >
              Add Property
            </Button>
          </Box>

          <Typography variant="h6" fontWeight={600} gutterBottom sx={{ color: '#667085' }}>
            Properties Directory
          </Typography>
          {properties.length > 0 ? (
            <TableContainer component={Paper} elevation={1} sx={{ mt: 2, borderRadius: '8px' }}>
              <Table size="small">
                <TableHead sx={{ backgroundColor: '#173458', '& .MuiTableCell-head': { color: '#ffffff', fontWeight: 'bold' } }}>
                  <TableRow>
                    <TableCell><strong>ID</strong></TableCell>
                    <TableCell><strong>Property Address</strong></TableCell>
                    <TableCell align="center"><strong>Actions</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {properties.map((prop) => (
                    <TableRow key={prop.id} hover>
                      <TableCell>{prop.id}</TableCell>
                      <TableCell>{prop.address}</TableCell>
                      <TableCell align="center">
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          disabled={actionLoading === prop.id}
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete ${prop.address}?`)) {
                              handleDeleteProperty(prop.id);
                            }
                          }}
                          sx={{ textTransform: 'none' }}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <Typography variant="body2" color="textSecondary" sx={{ fontStyle: 'italic', mt: 2 }}>
              No properties registered in directory.
            </Typography>
          )}
        </Paper>

      </Box>

      {/* Global alert/error dialog modal */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle sx={{ fontWeight: 700, color: dialogSeverity === 'error' ? '#d32f2f' : '#173458' }}>
          {dialogTitle}
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ whiteSpace: 'pre-line' }}>{dialogMessage}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)} variant="contained" autoFocus sx={{ textTransform: 'none' }}>
            Dismiss
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default CorporateUsers;
