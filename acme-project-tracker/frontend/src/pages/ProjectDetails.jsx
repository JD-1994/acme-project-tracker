import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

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
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8000/projects/${id}`)
      .then((response) => {
        setProject(response.data);
      })
      .catch((error) => {
        console.error("Error loading project:", error);
      });
  }, [id]);

  if (!project) {
    return (
      <Box>
        <Navbar />
        <Box sx={{ padding: 4 }}>
          <Typography>Loading project...</Typography>
        </Box>
      </Box>
    );
  }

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
                <Typography variant="h6">{project.name}</Typography>
                <Typography>Department: {project.department}</Typography>
                <Typography>Deadline: {project.deadline}</Typography>

                <Typography sx={{ mt: 2 }}>Status:</Typography>
                <Chip label={project.status} />
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6">Budget Summary</Typography>
                <Typography>Budget Used: {project.budgetUsed}</Typography>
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
                <ListItemText primary="Requirements Document" secondary="Completed" />
              </ListItem>
              <ListItem>
                <ListItemText primary="UI Prototype" secondary="In Progress" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Final Deployment" secondary="Not Started" />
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
                <ListItemText primary="Joshua Diaz" secondary="Frontend Developer" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Michael Chen" secondary="Backend Developer" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Sarah Lee" secondary="Project Manager" />
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

export default ProjectDetails;
