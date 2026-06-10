import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  TextField,
  Typography,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

import Navbar from "../components/Navbar";

function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  
  function loadProject() {
    api
      .get(`http://localhost:8000/projects/${id}`)
      .then((response) => {
        setProject(response.data);
      })
      .catch((error) => {
        console.error("Error loading project:", error);
      });
  }

  useEffect(() => {
    loadProject();
  }, [id]);

  function handleChange(event) {
    const { name, value } = event.target;

    setProject({
      ...project,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    api
      .put(`http://localhost:8000/projects/${id}`, project)
      .then(() => {
        loadProject();
      })
      .catch((error) => {
        console.error("Error updating project:", error);
      });
  }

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
                <Typography variant="h6" gutterBottom>
                  Current Project
                </Typography>

                <Typography>Name: {project.name}</Typography>
                <Typography>Department: {project.department}</Typography>
                <Typography>Deadline: {project.deadline}</Typography>

                <Typography sx={{ mt: 2 }}>Status:</Typography>
                <Chip
                        label={project.status}
                        color={
                          project.status === "COMPLETED"
                            ? "success"
                            : project.status === "IN_PROGRESS"
                            ? "primary"
                            : project.status === "AT_RISK"
                            ? "error"
                            : "default"
                        }
                      />

                <Typography sx={{ mt: 2 }}>
                  Budget Used: {project.budgetUsed}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Edit Project
                </Typography>

                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Project Name"
                    name="name"
                    value={project.name}
                    onChange={handleChange}
                    margin="normal"
                    required
                  />

                  <TextField
                    fullWidth
                    label="Department"
                    name="department"
                    value={project.department}
                    onChange={handleChange}
                    margin="normal"
                    required
                  />

                  <FormControl fullWidth margin="normal" required>
  <InputLabel>Status</InputLabel>

  <Select
    name="status"
    value={project.status}
    label="Status"
    onChange={handleChange}
  >
    <MenuItem value="PLANNED">PLANNED</MenuItem>
    <MenuItem value="IN_PROGRESS">IN_PROGRESS</MenuItem>
    <MenuItem value="AT_RISK">AT_RISK</MenuItem>
    <MenuItem value="COMPLETED">COMPLETED</MenuItem>
  </Select>
</FormControl>

                  <Typography sx={{ mt: 2, mb: 1 }}>
                    Deadline
                  </Typography>

                  <TextField
                    fullWidth
                    name="deadline"
                    type="date"
                    value={project.deadline}
                    onChange={handleChange}
                    required
                  />

                  <TextField
                    fullWidth
                    label="Budget Used"
                    name="budgetUsed"
                    value={project.budgetUsed}
                    onChange={handleChange}
                    margin="normal"
                    required
                  />

                  <Button type="submit" variant="contained" sx={{ mt: 2 }}>
                    Save Changes
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default ProjectDetails;
