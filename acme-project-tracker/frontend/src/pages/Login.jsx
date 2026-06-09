import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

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

          <TextField
            fullWidth
            label="Email"
            margin="normal"
            type="email"
          />

          <TextField
            fullWidth
            label="Password"
            margin="normal"
            type="password"
          />

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 3 }}
            onClick={() => navigate("/dashboard")}
          >
            Login
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Login;
