import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    if (email === "admin@acme.com" && password === "Password123") {
      setError("");
      navigate("/dashboard");
    } else {
      setError("Invalid email or password");
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f4f6f8",
      }}
    >
      <Card sx={{ width: 400, padding: 2 }}>
        <CardContent>
          <Typography variant="h4" align="center" gutterBottom>
            ACME Project Tracker
          </Typography>

          <Typography variant="body1" align="center" sx={{ mb: 3 }}>
            Login to continue
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Email"
              margin="normal"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <TextField
              fullWidth
              label="Password"
              margin="normal"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            <Button fullWidth variant="contained" sx={{ mt: 3 }} type="submit">
              Login
            </Button>
          </Box>

          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            Demo Login: admin@acme.com / Password123
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Login;