import React, { useState } from "react";
import { Container, Typography, TextField, Button, Box, Paper, Divider, Alert } from "@mui/material";
import { useAuth } from "../context/AuthContext";

const Notes: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [noteContent, setNoteContent] = useState("");
  const [noteIdToFetch, setNoteIdToFetch] = useState("");
  const [fetchedNote, setFetchedNote] = useState<any>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: noteContent }),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage(`Note created successfully! ID: ${data.note_id}`);
        setNoteContent("");
      } else {
        setError(data.error || "Failed to create note");
      }
    } catch (err) {
      setError("An error occurred");
    }
  };

  const handleFetchNote = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setFetchedNote(null);
    try {
      const response = await fetch(`/api/notes/${noteIdToFetch}`);
      const data = await response.json();
      if (response.ok) {
        setFetchedNote(data);
      } else {
        setError(data.error || "Note not found");
      }
    } catch (err) {
      setError("An error occurred");
    }
  };

  if (!isAuthenticated) {
    return (
      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Alert severity="warning">Please login to access Notes.</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>Notes Management (IDOR Testing)</Typography>
      
      {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>Create a New Note</Typography>
        <Box component="form" onSubmit={handleCreateNote}>
          <TextField
            fullWidth
            label="Note Content"
            multiline
            rows={4}
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
            margin="normal"
            required
          />
          <Button type="submit" variant="contained" color="primary">Create Note</Button>
        </Box>
      </Paper>

      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>View Note by ID (Vulnerable to IDOR)</Typography>
        <Box component="form" onSubmit={handleFetchNote} sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
          <TextField
            label="Note ID"
            type="number"
            value={noteIdToFetch}
            onChange={(e) => setNoteIdToFetch(e.target.value)}
            required
          />
          <Button type="submit" variant="outlined" color="secondary">Fetch Note</Button>
        </Box>

        {fetchedNote && (
          <Box sx={{ mt: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
            <Typography variant="subtitle1"><strong>Note ID:</strong> {fetchedNote.id}</Typography>
            <Typography variant="subtitle1"><strong>Owner ID:</strong> {fetchedNote.user_id}</Typography>
            <Divider sx={{ my: 1 }} />
            <Typography variant="body1">{fetchedNote.content}</Typography>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default Notes;
