import { useEffect, useState } from "react";
import api from "../services/api";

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
    api
      .get("/projects")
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

    api
      .post("/projects", newProject)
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
    api
      .delete(`/projects/${projectId}`)
      .then(() => {
        loadProjects();
      })
      .catch((error) => {
        console.error("Error deleting project:", error);
      });
  }

  function getStatusColor(status) {
    if (status === "COMPLETED") return "success";
    if (status === "IN_PROGRESS") return "primary";
    if (status === "AT_RISK") return "error";
    return "default";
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
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f4f6fb" }}>
      <Navbar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          px: { xs: 3, md: 6 },
          py: 4,
        }}
      >
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#0f172a",
              mb: 1,
            }}
          >
            Projects
          </Typography>

          <Typography variant="body1" sx={{ color: "#64748b" }}>
            Create, monitor, search, and manage project delivery across teams.
          </Typography>
        </Box>

        <Card
          sx={{
            mb: 4,
            borderRadius: 4,
            boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Add New Project
              </Typography>

              <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>
                Enter project information and submit it to the project tracker.
              </Typography>
            </Box>

            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 2.5,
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
                <Typography sx={{ mb: 1, color: "#475569", fontWeight: 600 }}>
                  Deadline
                </Typography>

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

              <Button
                type="submit"
                variant="contained"
                sx={{
                  height: 56,
                  borderRadius: 2,
                  fontWeight: 700,
                  backgroundColor: "#2563eb",
                  boxShadow: "0 10px 20px rgba(37, 99, 235, 0.25)",
                }}
              >
                Add Project
              </Button>
            </Box>
          </CardContent>
        </Card>

        <Card
          sx={{
            borderRadius: 4,
            boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", md: "center" },
                flexDirection: { xs: "column", md: "row" },
                gap: 2,
                mb: 3,
              }}
            >
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  Project Portfolio
                </Typography>

                <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>
                  Showing {filteredProjects.length} of {projects.length} projects
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  flexDirection: { xs: "column", sm: "row" },
                  width: { xs: "100%", md: "auto" },
                }}
              >
                <TextField
                  label="Search Projects"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  sx={{ minWidth: { xs: "100%", sm: 280 } }}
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
            </Box>

            <TableContainer
              component={Paper}
              sx={{
                borderRadius: 3,
                boxShadow: "none",
                border: "1px solid #e2e8f0",
                overflow: "hidden",
              }}
            >
              <Table>
                <TableHead sx={{ backgroundColor: "#f8fafc" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 800, color: "#334155" }}>
                      Project Name
                    </TableCell>
                    <TableCell sx={{ fontWeight: 800, color: "#334155" }}>
                      Department
                    </TableCell>
                    <TableCell sx={{ fontWeight: 800, color: "#334155" }}>
                      Status
                    </TableCell>
                    <TableCell sx={{ fontWeight: 800, color: "#334155" }}>
                      Deadline
                    </TableCell>
                    <TableCell sx={{ fontWeight: 800, color: "#334155" }}>
                      Budget Used
                    </TableCell>
                    <TableCell sx={{ fontWeight: 800, color: "#334155" }}>
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredProjects.map((project) => (
                    <TableRow
                      key={project.id}
                      hover
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                    >
                      <TableCell>
                        <a
                          href={`/projects/${project.id}`}
                          style={{
                            textDecoration: "none",
                            color: "#2563eb",
                            fontWeight: 800,
                          }}
                        >
                          {project.name}
                        </a>
                      </TableCell>

                      <TableCell sx={{ color: "#475569" }}>
                        {project.department}
                      </TableCell>

                      <TableCell>
                        <Chip
                          label={project.status}
                          color={getStatusColor(project.status)}
                          sx={{
                            fontWeight: 700,
                            borderRadius: 2,
                          }}
                        />
                      </TableCell>

                      <TableCell sx={{ color: "#475569" }}>
                        {project.deadline}
                      </TableCell>

                      <TableCell sx={{ color: "#475569", fontWeight: 700 }}>
                        {project.budgetUsed}
                      </TableCell>

                      <TableCell>
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          sx={{
                            borderRadius: 2,
                            fontWeight: 700,
                          }}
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
        PaperProps={{
          sx: {
            borderRadius: 4,
            p: 1,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>Delete Project</DialogTitle>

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