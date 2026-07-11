import React, { useState } from "react";
import { Container, Typography, TextField, Button, Box, Paper, Alert } from "@mui/material";
import { useAuth } from "../context/AuthContext";

const UserDetails: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [userIdToFetch, setUserIdToFetch] = useState("");
  const [fetchedUser, setFetchedUser] = useState<any>(null);
  const [error, setError] = useState("");

  const handleFetchUserDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setFetchedUser(null);
    try {
      const response = await fetch(`/api/users/${userIdToFetch}/details`);
      const data = await response.json();
      if (response.ok) {
        setFetchedUser(data);
      } else {
        setError(data.error || "User not found");
      }
    } catch (err) {
      setError("An error occurred");
    }
  };

  if (!isAuthenticated) {
    return (
      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Alert severity="warning">Please login to access User Details.</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>User Details (IDOR Testing)</Typography>
      
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Fetch User Information by ID</Typography>
        <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
          Note: This endpoint should normally only allow users to see their own details.
        </Typography>
        <Box component="form" onSubmit={handleFetchUserDetails} sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
          <TextField
            label="User ID"
            type="number"
            value={userIdToFetch}
            onChange={(e) => setUserIdToFetch(e.target.value)}
            required
          />
          <Button type="submit" variant="contained" color="primary">Fetch Details</Button>
        </Box>

        {fetchedUser && (
          <Box sx={{ mt: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
            <Typography variant="subtitle1"><strong>User ID:</strong> {fetchedUser.id}</Typography>
            <Typography variant="subtitle1"><strong>Username:</strong> {fetchedUser.username}</Typography>
            <Typography variant="subtitle1"><strong>Email:</strong> {fetchedUser.email}</Typography>
            <Typography variant="subtitle1"><strong>Role:</strong> {fetchedUser.role}</Typography>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default UserDetails;
