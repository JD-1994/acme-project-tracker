import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  LinearProgress,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import Navbar from "../components/Navbar";

function Resources() {
  const [resources, setResources] = useState([]);
  const [resourceToEdit, setResourceToEdit] = useState(null);
  const [resourceToDelete, setResourceToDelete] = useState(null);

  const [newResource, setNewResource] = useState({
    name: "",
    role: "",
    department: "",
    allocation: "",
    status: "",
  });

  function loadResources() {
    api
      .get("/resources")
      .then((response) => {
        setResources(response.data);
      })
      .catch((error) => {
        console.error("Error loading resources:", error);
      });
  }

  useEffect(() => {
    loadResources();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setNewResource({
      ...newResource,
      [name]: value,
    });
  }

  function handleEditChange(event) {
    const { name, value } = event.target;

    setResourceToEdit({
      ...resourceToEdit,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    api
      .post("/resources", {
        ...newResource,
        allocation: Number(newResource.allocation),
      })
      .then(() => {
        setNewResource({
          name: "",
          role: "",
          department: "",
          allocation: "",
          status: "",
        });

        loadResources();
      })
      .catch((error) => {
        console.error("Error creating resource:", error);
      });
  }

  function handleUpdate() {
    api
      .put(`/resources/${resourceToEdit.id}`, {
        ...resourceToEdit,
        allocation: Number(resourceToEdit.allocation),
      })
      .then(() => {
        setResourceToEdit(null);
        loadResources();
      })
      .catch((error) => {
        console.error("Error updating resource:", error);
      });
  }

  function handleDelete(resourceId) {
    api
      .delete(`/resources/${resourceId}`)
      .then(() => {
        loadResources();
      })
      .catch((error) => {
        console.error("Error deleting resource:", error);
      });
  }

  const totalResources = resources.length;

  const overallocatedResources = resources.filter(
    (resource) => resource.status === "OVERALLOCATED"
  ).length;

  const normalResources = resources.filter(
    (resource) => resource.status === "NORMAL"
  ).length;

  const averageAllocation =
    totalResources > 0
      ? Math.round(
          resources.reduce(
            (total, resource) => total + Number(resource.allocation || 0),
            0
          ) / totalResources
        )
      : 0;

  function getChipColor(status) {
    if (status === "OVERALLOCATED") return "error";
    return "success";
  }

  function getProgressColor(allocation) {
    if (allocation >= 100) return "error";
    if (allocation >= 80) return "warning";
    return "primary";
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f4f6f8" }}>
      <Navbar />

      <Box sx={{ flexGrow: 1, p: 4, width: "100%" }}>
        <Box sx={{ mb: 4, textAlign: "left" }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a" }}>
            Resources
          </Typography>
          <Typography sx={{ color: "#64748b", mt: 1 }}>
            Monitor team allocation, role coverage, and resource health across projects.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 3,
            mb: 4,
          }}
        >
          <Card sx={{ borderRadius: 4, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)" }}>
            <CardContent>
              <Typography sx={{ color: "#64748b", fontWeight: 700 }}>
                Total Resources
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a", mt: 1 }}>
                {totalResources}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 4, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)" }}>
            <CardContent>
              <Typography sx={{ color: "#64748b", fontWeight: 700 }}>
                Normal Capacity
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, color: "#16a34a", mt: 1 }}>
                {normalResources}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 4, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)" }}>
            <CardContent>
              <Typography sx={{ color: "#64748b", fontWeight: 700 }}>
                Overallocated
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, color: "#dc2626", mt: 1 }}>
                {overallocatedResources}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 4, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)" }}>
            <CardContent>
              <Typography sx={{ color: "#64748b", fontWeight: 700 }}>
                Avg Allocation
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, color: "#2563eb", mt: 1 }}>
                {averageAllocation}%
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Card
          sx={{
            mb: 4,
            borderRadius: 4,
            boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
              Add New Resource
            </Typography>

            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 2,
                alignItems: "end",
              }}
            >
              <TextField
                label="Team Member"
                name="name"
                value={newResource.name}
                onChange={handleChange}
                required
              />

              <TextField
                label="Role"
                name="role"
                value={newResource.role}
                onChange={handleChange}
                required
              />

              <TextField
                label="Department"
                name="department"
                value={newResource.department}
                onChange={handleChange}
                required
              />

              <TextField
                label="Allocation"
                name="allocation"
                type="number"
                value={newResource.allocation}
                onChange={handleChange}
                inputProps={{ min: 0, max: 150 }}
                required
              />

              <FormControl required>
                <InputLabel>Status</InputLabel>
                <Select
                  name="status"
                  value={newResource.status}
                  label="Status"
                  onChange={handleChange}
                >
                  <MenuItem value="NORMAL">NORMAL</MenuItem>
                  <MenuItem value="OVERALLOCATED">OVERALLOCATED</MenuItem>
                </Select>
              </FormControl>

              <Button
                type="submit"
                variant="contained"
                sx={{
                  height: 56,
                  borderRadius: 2,
                  fontWeight: 700,
                  backgroundColor: "#2563eb",
                }}
              >
                Add Resource
              </Button>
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
            <Box sx={{ mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Resource Portfolio
              </Typography>
              <Typography sx={{ color: "#64748b", mt: 0.5 }}>
                Showing {resources.length} team members and their current allocation.
              </Typography>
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
                    <TableCell sx={{ fontWeight: 700 }}>Team Member</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Role</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Department</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Allocation</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {resources.map((resource) => (
                    <TableRow key={resource.id} hover>
                      <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                        {resource.name}
                      </TableCell>

                      <TableCell>{resource.role}</TableCell>
                      <TableCell>{resource.department}</TableCell>

                      <TableCell sx={{ minWidth: 240 }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>
                            Utilization
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>
                            {resource.allocation}%
                          </Typography>
                        </Box>

                        <LinearProgress
                          variant="determinate"
                          value={Math.min(Number(resource.allocation || 0), 100)}
                          color={getProgressColor(Number(resource.allocation || 0))}
                          sx={{
                            height: 10,
                            borderRadius: 5,
                            backgroundColor: "#e2e8f0",
                          }}
                        />
                      </TableCell>

                      <TableCell>
                        <Chip
                          label={resource.status}
                          color={getChipColor(resource.status)}
                          sx={{ fontWeight: 700 }}
                        />
                      </TableCell>

                      <TableCell>
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Button
                            variant="outlined"
                            sx={{ borderRadius: 2, fontWeight: 700 }}
                            onClick={() => setResourceToEdit(resource)}
                          >
                            Edit
                          </Button>

                          <Button
                            variant="outlined"
                            color="error"
                            sx={{ borderRadius: 2, fontWeight: 700 }}
                            onClick={() => setResourceToDelete(resource)}
                          >
                            Delete
                          </Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>

      <Dialog open={Boolean(resourceToEdit)} onClose={() => setResourceToEdit(null)}>
        <DialogTitle>Edit Resource</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            label="Team Member"
            name="name"
            value={resourceToEdit?.name || ""}
            onChange={handleEditChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Role"
            name="role"
            value={resourceToEdit?.role || ""}
            onChange={handleEditChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Department"
            name="department"
            value={resourceToEdit?.department || ""}
            onChange={handleEditChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Allocation"
            name="allocation"
            type="number"
            value={resourceToEdit?.allocation || ""}
            onChange={handleEditChange}
            inputProps={{ min: 0, max: 150 }}
            margin="normal"
          />

          <FormControl fullWidth margin="normal">
            <InputLabel>Status</InputLabel>
            <Select
              name="status"
              value={resourceToEdit?.status || ""}
              label="Status"
              onChange={handleEditChange}
            >
              <MenuItem value="NORMAL">NORMAL</MenuItem>
              <MenuItem value="OVERALLOCATED">OVERALLOCATED</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setResourceToEdit(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleUpdate}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={Boolean(resourceToDelete)}
        onClose={() => setResourceToDelete(null)}
      >
        <DialogTitle>Delete Resource</DialogTitle>

        <DialogContent>
          Are you sure you want to delete{" "}
          <strong>{resourceToDelete?.name}</strong>?
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setResourceToDelete(null)}>Cancel</Button>

          <Button
            color="error"
            variant="contained"
            onClick={() => {
              handleDelete(resourceToDelete.id);
              setResourceToDelete(null);
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Resources;