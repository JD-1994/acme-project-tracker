import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

import {
  Box,
  Button,
  Card,
  CardContent,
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
      .get(`/projects/${id}`)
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
      .put(`/projects/${id}`, project)
      .then(() => {
        loadProject();
      })
      .catch((error) => {
        console.error("Error updating project:", error);
      });
  }

  function getChipColor(status) {
    if (status === "COMPLETED") return "success";
    if (status === "IN_PROGRESS") return "primary";
    if (status === "AT_RISK") return "error";
    return "default";
  }

  if (!project) {
    return (
      <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f4f6f8" }}>
        <Navbar />
        <Box sx={{ flexGrow: 1, p: 4, width: "100%" }}>
          <Typography sx={{ color: "#64748b" }}>Loading project...</Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f4f6f8" }}>
      <Navbar />

      <Box sx={{ flexGrow: 1, p: 4, width: "100%" }}>
        <Box sx={{ mb: 4, textAlign: "left" }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a" }}>
            Project Details
          </Typography>

          <Typography sx={{ color: "#64748b", mt: 1 }}>
            Review project information, update status, and manage portfolio details.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
            gap: 3,
          }}
        >
          <Card
            sx={{
              borderRadius: 4,
              boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                Current Project
              </Typography>

              <Box sx={{ display: "grid", gap: 2 }}>
                <Box>
                  <Typography sx={{ color: "#64748b", fontWeight: 700 }}>
                    Project Name
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: "#0f172a" }}>
                    {project.name}
                  </Typography>
                </Box>

                <Box>
                  <Typography sx={{ color: "#64748b", fontWeight: 700 }}>
                    Department
                  </Typography>
                  <Typography sx={{ color: "#0f172a", fontWeight: 600 }}>
                    {project.department}
                  </Typography>
                </Box>

                <Box>
                  <Typography sx={{ color: "#64748b", fontWeight: 700 }}>
                    Deadline
                  </Typography>
                  <Typography sx={{ color: "#0f172a", fontWeight: 600 }}>
                    {project.deadline}
                  </Typography>
                </Box>

                <Box>
                  <Typography sx={{ color: "#64748b", fontWeight: 700, mb: 1 }}>
                    Status
                  </Typography>
                  <Chip
                    label={project.status}
                    color={getChipColor(project.status)}
                    sx={{ fontWeight: 700 }}
                  />
                </Box>

                <Box>
                  <Typography sx={{ color: "#64748b", fontWeight: 700 }}>
                    Budget Used
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: "#2563eb" }}>
                    {project.budgetUsed}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card
            sx={{
              borderRadius: 4,
              boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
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

                <Typography sx={{ mt: 2, mb: 1, color: "#475569", fontWeight: 600 }}>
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

                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    mt: 3,
                    height: 48,
                    borderRadius: 2,
                    fontWeight: 700,
                    backgroundColor: "#2563eb",
                  }}
                >
                  Save Changes
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}

export default ProjectDetails;