import { useEffect, useState } from "react";
import axios from "axios";

import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Table,
  TableBody,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import Navbar from "../components/Navbar";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [projectToDelete, setProjectToDelete] = useState(null);

  const [newProject, setNewProject] = useState({
    name: "",
    department: "",
    status: "",
    deadline: "",
    budgetUsed: "",
  });

  function loadProjects() {
    axios
      .get("http://localhost:8000/projects")
      .then((response) => {
        setProjects(response.data);
      })
      .catch((error) => {
        console.error("Error loading projects:", error);
      });
  }

  useEffect(() => {
    loadProjects();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setNewProject({
      ...newProject,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    axios
      .post("http://localhost:8000/projects", newProject)
      .then(() => {
        setNewProject({
          name: "",
          department: "",
          status: "",
          deadline: "",
          budgetUsed: "",
        });

        loadProjects();
      })
      .catch((error) => {
        console.error("Error creating project:", error);
      });
  }

  function handleDelete(projectId) {
    axios
      .delete(`http://localhost:8000/projects/${projectId}`)
      .then(() => {
        loadProjects();
      })
      .catch((error) => {
        console.error("Error deleting project:", error);
      });
  }

  const filteredProjects = projects.filter((project) => {
    const projectName = project.name || "";
    const projectDepartment = project.department || "";
    const projectStatus = project.status || "";
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      projectName.toLowerCase().includes(search) ||
      projectDepartment.toLowerCase().includes(search) ||
      projectStatus.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "ALL" || projectStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <Box>
      <Navbar />

      <Box sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          Projects
        </Typography>

        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Add New Project
            </Typography>

            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: 2,
                alignItems: "end",
              }}
            >
              <TextField
                label="Project Name"
                name="name"
                value={newProject.name}
                onChange={handleChange}
                required
              />

              <TextField
                label="Department"
                name="department"
                value={newProject.department}
                onChange={handleChange}
                required
              />

              <FormControl required>
                <InputLabel>Status</InputLabel>
                <Select
                  name="status"
                  value={newProject.status}
                  label="Status"
                  onChange={handleChange}
                >
                  <MenuItem value="PLANNED">PLANNED</MenuItem>
                  <MenuItem value="IN_PROGRESS">IN_PROGRESS</MenuItem>
                  <MenuItem value="AT_RISK">AT_RISK</MenuItem>
                  <MenuItem value="COMPLETED">COMPLETED</MenuItem>
                </Select>
              </FormControl>

              <Box>
                <Typography sx={{ mb: 1 }}>Deadline</Typography>
                <TextField
                  fullWidth
                  name="deadline"
                  type="date"
                  value={newProject.deadline}
                  onChange={handleChange}
                  required
                />
              </Box>

              <TextField
                label="Budget Used"
                name="budgetUsed"
                value={newProject.budgetUsed}
                onChange={handleChange}
                placeholder="25%"
                required
              />

              <Button type="submit" variant="contained" sx={{ height: 56 }}>
                Add Project
              </Button>
            </Box>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
              <TextField
                label="Search Projects"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  label="Status"
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <MenuItem value="ALL">ALL</MenuItem>
                  <MenuItem value="PLANNED">PLANNED</MenuItem>
                  <MenuItem value="IN_PROGRESS">IN_PROGRESS</MenuItem>
                  <MenuItem value="AT_RISK">AT_RISK</MenuItem>
                  <MenuItem value="COMPLETED">COMPLETED</MenuItem>
                </Select>
              </FormControl>
            </Box>

            <Typography sx={{ mb: 2 }}>
              Showing {filteredProjects.length} of {projects.length} projects
            </Typography>

            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Project Name</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Deadline</TableCell>
                    <TableCell>Budget Used</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredProjects.map((project) => (
                    <TableRow key={project.id}>
                      <TableCell>
                        <a
                          href={`/projects/${project.id}`}
                          style={{
                            textDecoration: "none",
                            color: "#1976d2",
                            fontWeight: "bold",
                          }}
                        >
                          {project.name}
                        </a>
                      </TableCell>

                      <TableCell>{project.department}</TableCell>

                      <TableCell>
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
                      </TableCell>

                      <TableCell>{project.deadline}</TableCell>
                      <TableCell>{project.budgetUsed}</TableCell>

                      <TableCell>
                        <Button
                          variant="outlined"
                          color="error"
                          onClick={() => setProjectToDelete(project)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>

      <Dialog
        open={Boolean(projectToDelete)}
        onClose={() => setProjectToDelete(null)}
      >
        <DialogTitle>Delete Project</DialogTitle>

        <DialogContent>
          Are you sure you want to delete{" "}
          <strong>{projectToDelete?.name}</strong>?
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setProjectToDelete(null)}>Cancel</Button>

          <Button
            color="error"
            variant="contained"
            onClick={() => {
              handleDelete(projectToDelete.id);
              setProjectToDelete(null);
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Projects;