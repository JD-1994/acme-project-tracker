import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  List,
  ListItem,
  ListItemText,
  Chip,
} from "@mui/material";

import Navbar from "../components/Navbar";

function ProjectDetails() {
  return (
    <Box>
      <Navbar />

      <Box sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          Project Details
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  Website Redesign
                </Typography>

                <Typography>
                  Department: Marketing
                </Typography>

                <Typography>
                  Project Manager: Sarah Lee
                </Typography>

                <Typography sx={{ mt: 2 }}>
                  Status:
                </Typography>

                <Chip label="IN_PROGRESS" />
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  Budget Summary
                </Typography>

                <Typography>
                  Planned Budget: $100,000
                </Typography>

                <Typography>
                  Actual Spend: $74,000
                </Typography>

                <Typography>
                  Remaining Budget: $26,000
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Deliverables
            </Typography>

            <List>
              <ListItem>
                <ListItemText
                  primary="Requirements Document"
                  secondary="Completed"
                />
              </ListItem>

              <ListItem>
                <ListItemText
                  primary="UI Prototype"
                  secondary="In Progress"
                />
              </ListItem>

              <ListItem>
                <ListItemText
                  primary="Final Deployment"
                  secondary="Not Started"
                />
              </ListItem>
            </List>
          </CardContent>
        </Card>

        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Assigned Resources
            </Typography>

            <List>
              <ListItem>
                <ListItemText
                  primary="Joshua Diaz"
                  secondary="Frontend Developer"
                />
              </ListItem>

              <ListItem>
                <ListItemText
                  primary="Michael Chen"
                  secondary="Backend Developer"
                />
              </ListItem>

              <ListItem>
                <ListItemText
                  primary="Sarah Lee"
                  secondary="Project Manager"
                />
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

export default ProjectDetails;
