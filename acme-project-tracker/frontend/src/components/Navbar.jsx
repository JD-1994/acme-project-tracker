import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          ACME Project Tracker
        </Typography>

        <Box>
          <Button color="inherit" onClick={() => navigate("/dashboard")}>
            Dashboard
          </Button>

          <Button color="inherit" onClick={() => navigate("/projects")}>
            Projects
          </Button>

          <Button color="inherit" onClick={() => navigate("/deliverables")}>
            Deliverables
          </Button>

          <Button color="inherit" onClick={() => navigate("/resources")}>
            Resources
          </Button>

          <Button color="inherit" onClick={() => navigate("/budget")}>
            Budget
          </Button>

          <Button color="inherit" onClick={() => navigate("/")}>
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
