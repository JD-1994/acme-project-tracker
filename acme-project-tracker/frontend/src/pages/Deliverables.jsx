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

function Deliverables() {
  const [deliverables, setDeliverables] = useState([]);
  const [deliverableToDelete, setDeliverableToDelete] = useState(null);
  const [deliverableToEdit, setDeliverableToEdit] = useState(null);

  const [newDeliverable, setNewDeliverable] = useState({
    projectId: "",
    title: "",
    owner: "",
    status: "",
    dueDate: "",
    progress: "",
  });

  function loadDeliverables() {
    api
      .get("/deliverables")
      .then((response) => {
        setDeliverables(response.data);
      })
      .catch((error) => {
        console.error("Error loading deliverables:", error);
      });
  }

  useEffect(() => {
    loadDeliverables();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setNewDeliverable({
      ...newDeliverable,
      [name]: value,
    });
  }

  function handleEditChange(event) {
    const { name, value } = event.target;

    setDeliverableToEdit({
      ...deliverableToEdit,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    api
      .post("/deliverables", {
        ...newDeliverable,
        projectId: Number(newDeliverable.projectId),
        progress: Number(newDeliverable.progress),
      })
      .then(() => {
        setNewDeliverable({
          projectId: "",
          title: "",
          owner: "",
          status: "",
          dueDate: "",
          progress: "",
        });

        loadDeliverables();
      })
      .catch((error) => {
        console.error("Error creating deliverable:", error);
      });
  }

  function handleUpdate() {
    api
      .put(`/deliverables/${deliverableToEdit.id}`, {
        ...deliverableToEdit,
        projectId: Number(deliverableToEdit.projectId),
        progress: Number(deliverableToEdit.progress),
      })
      .then(() => {
        setDeliverableToEdit(null);
        loadDeliverables();
      })
      .catch((error) => {
        console.error("Error updating deliverable:", error);
      });
  }

  function handleDelete(deliverableId) {
    api
      .delete(`/deliverables/${deliverableId}`)
      .then(() => {
        loadDeliverables();
      })
      .catch((error) => {
        console.error("Error deleting deliverable:", error);
      });
  }

  function getChipColor(status) {
    if (status === "COMPLETED") return "success";
    if (status === "IN_PROGRESS") return "primary";
    if (status === "BLOCKED") return "error";
    return "default";
  }

  function getProgressColor(progress) {
    if (progress >= 80) return "success";
    if (progress >= 50) return "primary";
    if (progress >= 25) return "warning";
    return "error";
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f4f6f8" }}>
      <Navbar />

      <Box sx={{ flexGrow: 1, p: 4, width: "100%" }}>
        <Box sx={{ mb: 4, textAlign: "left" }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a" }}>
            Deliverables
          </Typography>
          <Typography sx={{ color: "#64748b", mt: 1 }}>
            Track project milestones, ownership, due dates, and completion progress.
          </Typography>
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
              Add New Deliverable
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
                label="Project ID"
                name="projectId"
                type="number"
                value={newDeliverable.projectId}
                onChange={handleChange}
                required
              />

              <TextField
                label="Deliverable Title"
                name="title"
                value={newDeliverable.title}
                onChange={handleChange}
                required
              />

              <TextField
                label="Owner"
                name="owner"
                value={newDeliverable.owner}
                onChange={handleChange}
                required
              />

              <FormControl required>
                <InputLabel>Status</InputLabel>
                <Select
                  name="status"
                  value={newDeliverable.status}
                  label="Status"
                  onChange={handleChange}
                >
                  <MenuItem value="PLANNED">PLANNED</MenuItem>
                  <MenuItem value="IN_PROGRESS">IN_PROGRESS</MenuItem>
                  <MenuItem value="BLOCKED">BLOCKED</MenuItem>
                  <MenuItem value="COMPLETED">COMPLETED</MenuItem>
                </Select>
              </FormControl>

              <Box>
                <Typography sx={{ mb: 1, color: "#475569", fontWeight: 600 }}>
                  Due Date
                </Typography>
                <TextField
                  fullWidth
                  name="dueDate"
                  type="date"
                  value={newDeliverable.dueDate}
                  onChange={handleChange}
                  required
                />
              </Box>

              <TextField
                label="Progress"
                name="progress"
                type="number"
                value={newDeliverable.progress}
                onChange={handleChange}
                inputProps={{ min: 0, max: 100 }}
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
                }}
              >
                Add Deliverable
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
                Deliverable Portfolio
              </Typography>
              <Typography sx={{ color: "#64748b", mt: 0.5 }}>
                Showing {deliverables.length} active deliverables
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
                    <TableCell sx={{ fontWeight: 700 }}>Deliverable</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Project ID</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Owner</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Due Date</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Progress</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {deliverables.map((item) => (
                    <TableRow key={item.id} hover>
                      <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                        {item.title}
                      </TableCell>

                      <TableCell>{item.projectId}</TableCell>
                      <TableCell>{item.owner}</TableCell>

                      <TableCell>
                        <Chip
                          label={item.status}
                          color={getChipColor(item.status)}
                          sx={{ fontWeight: 700 }}
                        />
                      </TableCell>

                      <TableCell>{item.dueDate}</TableCell>

                      <TableCell sx={{ minWidth: 220 }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>
                            Completion
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>
                            {item.progress}%
                          </Typography>
                        </Box>

                        <LinearProgress
                          variant="determinate"
                          value={item.progress}
                          color={getProgressColor(item.progress)}
                          sx={{
                            height: 10,
                            borderRadius: 5,
                            backgroundColor: "#e2e8f0",
                          }}
                        />
                      </TableCell>

                      <TableCell>
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Button
                            variant="outlined"
                            sx={{ borderRadius: 2, fontWeight: 700 }}
                            onClick={() => setDeliverableToEdit(item)}
                          >
                            Edit
                          </Button>

                          <Button
                            variant="outlined"
                            color="error"
                            sx={{ borderRadius: 2, fontWeight: 700 }}
                            onClick={() => setDeliverableToDelete(item)}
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

      <Dialog open={Boolean(deliverableToEdit)} onClose={() => setDeliverableToEdit(null)}>
        <DialogTitle>Edit Deliverable</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            label="Project ID"
            name="projectId"
            type="number"
            value={deliverableToEdit?.projectId || ""}
            onChange={handleEditChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Deliverable Title"
            name="title"
            value={deliverableToEdit?.title || ""}
            onChange={handleEditChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Owner"
            name="owner"
            value={deliverableToEdit?.owner || ""}
            onChange={handleEditChange}
            margin="normal"
          />

          <FormControl fullWidth margin="normal">
            <InputLabel>Status</InputLabel>
            <Select
              name="status"
              value={deliverableToEdit?.status || ""}
              label="Status"
              onChange={handleEditChange}
            >
              <MenuItem value="PLANNED">PLANNED</MenuItem>
              <MenuItem value="IN_PROGRESS">IN_PROGRESS</MenuItem>
              <MenuItem value="BLOCKED">BLOCKED</MenuItem>
              <MenuItem value="COMPLETED">COMPLETED</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            name="dueDate"
            type="date"
            value={deliverableToEdit?.dueDate || ""}
            onChange={handleEditChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Progress"
            name="progress"
            type="number"
            value={deliverableToEdit?.progress || ""}
            onChange={handleEditChange}
            inputProps={{ min: 0, max: 100 }}
            margin="normal"
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setDeliverableToEdit(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleUpdate}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={Boolean(deliverableToDelete)}
        onClose={() => setDeliverableToDelete(null)}
      >
        <DialogTitle>Delete Deliverable</DialogTitle>

        <DialogContent>
          Are you sure you want to delete{" "}
          <strong>{deliverableToDelete?.title}</strong>?
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setDeliverableToDelete(null)}>Cancel</Button>

          <Button
            color="error"
            variant="contained"
            onClick={() => {
              handleDelete(deliverableToDelete.id);
              setDeliverableToDelete(null);
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Deliverables;