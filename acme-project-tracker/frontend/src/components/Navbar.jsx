import {
  Box,
  Button,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const drawerWidth = 260;

/**
 * Left sidebar navigation shared across dashboard pages.
 */
function Navbar() {
  const navigate = useNavigate();

  const navItems = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Projects", path: "/projects" },
    { label: "Deliverables", path: "/deliverables" },
    { label: "Resources", path: "/resources" },
    { label: "Budget", path: "/budget" },
  ];

  return (
    <>
      <Box sx={{ width: drawerWidth, flexShrink: 0 }} />

      <Paper
        elevation={0}
        square
        sx={{
          width: drawerWidth,
          height: "100vh",
          position: "fixed",
          top: 0,
          left: 0,
          borderRight: "1px solid #d1d5db",
          background: "linear-gradient(180deg, #1e3a8a 0%, #1f2937 100%)",
          color: "#f9fafb",
          display: "flex",
          flexDirection: "column",
          zIndex: 1200,
        }}
      >
        <Box sx={{ px: 3, py: 3 }}>
          <Typography variant="overline" sx={{ letterSpacing: 1.6, color: "#bfdbfe" }}>
            ACME PLATFORM
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
            Project Tracker
          </Typography>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.18)" }} />

        <List sx={{ px: 1.5, py: 2, flexGrow: 1 }}>
          {navItems.map((item) => (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: 2,
                  px: 1.5,
                  py: 1,
                  "&:hover": {
                    backgroundColor: "rgba(191, 219, 254, 0.18)",
                  },
                }}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    color: "#e5e7eb",
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Box sx={{ p: 2 }}>
          <Button
            fullWidth
            variant="contained"
            onClick={() => navigate("/")}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
              backgroundColor: "#3b82f6",
              "&:hover": { backgroundColor: "#2563eb" },
            }}
          >
            Logout
          </Button>
        </Box>
      </Paper>
    </>
  );
}

export default Navbar;
