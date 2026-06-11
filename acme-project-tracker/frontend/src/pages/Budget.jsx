import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  LinearProgress,
  Paper,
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

function Budget() {
  const [budgets, setBudgets] = useState([]);
  const [budgetToEdit, setBudgetToEdit] = useState(null);
  const [budgetToDelete, setBudgetToDelete] = useState(null);

  const [newBudget, setNewBudget] = useState({
    projectId: "",
    plannedBudget: "",
    actualSpend: "",
    remainingBudget: "",
  });

  function loadBudgets() {
    api
      .get("/budgets")
      .then((response) => {
        setBudgets(response.data);
      })
      .catch((error) => {
        console.error("Error loading budgets:", error);
      });
  }

  useEffect(() => {
    loadBudgets();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setNewBudget({
      ...newBudget,
      [name]: value,
    });
  }

  function handleEditChange(event) {
    const { name, value } = event.target;

    setBudgetToEdit({
      ...budgetToEdit,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    api
      .post("/budgets", {
        projectId: Number(newBudget.projectId),
        plannedBudget: Number(newBudget.plannedBudget),
        actualSpend: Number(newBudget.actualSpend),
        remainingBudget: Number(newBudget.remainingBudget),
      })
      .then(() => {
        setNewBudget({
          projectId: "",
          plannedBudget: "",
          actualSpend: "",
          remainingBudget: "",
        });

        loadBudgets();
      })
      .catch((error) => {
        console.error("Error creating budget:", error);
      });
  }

  function handleUpdate() {
    api
      .put(`/budgets/${budgetToEdit.id}`, {
        projectId: Number(budgetToEdit.projectId),
        plannedBudget: Number(budgetToEdit.plannedBudget),
        actualSpend: Number(budgetToEdit.actualSpend),
        remainingBudget: Number(budgetToEdit.remainingBudget),
      })
      .then(() => {
        setBudgetToEdit(null);
        loadBudgets();
      })
      .catch((error) => {
        console.error("Error updating budget:", error);
      });
  }

  function handleDelete(budgetId) {
    api
      .delete(`/budgets/${budgetId}`)
      .then(() => {
        loadBudgets();
      })
      .catch((error) => {
        console.error("Error deleting budget:", error);
      });
  }

  const totalPlanned = budgets.reduce(
    (sum, budget) => sum + Number(budget.plannedBudget || 0),
    0
  );

  const totalActual = budgets.reduce(
    (sum, budget) => sum + Number(budget.actualSpend || 0),
    0
  );

  const totalRemaining = budgets.reduce(
    (sum, budget) => sum + Number(budget.remainingBudget || 0),
    0
  );

  const utilization =
    totalPlanned > 0 ? Math.round((totalActual / totalPlanned) * 100) : 0;

  function getProgressColor() {
    if (utilization >= 90) return "error";
    if (utilization >= 75) return "warning";
    return "primary";
  }

  function formatMoney(value) {
    return Number(value || 0).toLocaleString();
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f4f6f8" }}>
      <Navbar />

      <Box sx={{ flexGrow: 1, p: 4, width: "100%" }}>
        <Box sx={{ mb: 4, textAlign: "left" }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a" }}>
            Budget Tracking
          </Typography>

          <Typography sx={{ color: "#64748b", mt: 1 }}>
            Monitor project spending, budget health, and financial performance.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 3,
            mb: 4,
          }}
        >
          <Card sx={{ borderRadius: 4, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)" }}>
            <CardContent>
              <Typography sx={{ color: "#64748b", fontWeight: 700 }}>
                Planned Budget
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, color: "#2563eb", mt: 1 }}>
                ${formatMoney(totalPlanned)}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 4, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)" }}>
            <CardContent>
              <Typography sx={{ color: "#64748b", fontWeight: 700 }}>
                Actual Spend
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, color: "#dc2626", mt: 1 }}>
                ${formatMoney(totalActual)}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 4, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)" }}>
            <CardContent>
              <Typography sx={{ color: "#64748b", fontWeight: 700 }}>
                Remaining Budget
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, color: "#16a34a", mt: 1 }}>
                ${formatMoney(totalRemaining)}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 4, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)" }}>
            <CardContent>
              <Typography sx={{ color: "#64748b", fontWeight: 700 }}>
                Utilization
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a", mt: 1 }}>
                {utilization}%
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Card sx={{ mb: 4, borderRadius: 4, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)" }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
              Add Budget Record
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
                value={newBudget.projectId}
                onChange={handleChange}
                required
              />

              <TextField
                label="Planned Budget"
                name="plannedBudget"
                type="number"
                value={newBudget.plannedBudget}
                onChange={handleChange}
                required
              />

              <TextField
                label="Actual Spend"
                name="actualSpend"
                type="number"
                value={newBudget.actualSpend}
                onChange={handleChange}
                required
              />

              <TextField
                label="Remaining Budget"
                name="remainingBudget"
                type="number"
                value={newBudget.remainingBudget}
                onChange={handleChange}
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
                Add Budget
              </Button>
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 4, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)" }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              Budget Utilization
            </Typography>

            <Typography sx={{ color: "#64748b", mb: 2 }}>
              Current portfolio utilization is {utilization}%.
            </Typography>

            <LinearProgress
              variant="determinate"
              value={utilization}
              color={getProgressColor()}
              sx={{
                height: 14,
                borderRadius: 7,
                backgroundColor: "#e2e8f0",
                mb: 4,
              }}
            />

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
                    <TableCell sx={{ fontWeight: 700 }}>Project ID</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Planned Budget</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Actual Spend</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Remaining Budget</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {budgets.map((budget) => (
                    <TableRow key={budget.id} hover>
                      <TableCell sx={{ fontWeight: 700 }}>{budget.projectId}</TableCell>
                      <TableCell>${formatMoney(budget.plannedBudget)}</TableCell>
                      <TableCell>${formatMoney(budget.actualSpend)}</TableCell>
                      <TableCell>${formatMoney(budget.remainingBudget)}</TableCell>

                      <TableCell>
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Button
                            variant="outlined"
                            sx={{ borderRadius: 2, fontWeight: 700 }}
                            onClick={() => setBudgetToEdit(budget)}
                          >
                            Edit
                          </Button>

                          <Button
                            variant="outlined"
                            color="error"
                            sx={{ borderRadius: 2, fontWeight: 700 }}
                            onClick={() => setBudgetToDelete(budget)}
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

      <Dialog open={Boolean(budgetToEdit)} onClose={() => setBudgetToEdit(null)}>
        <DialogTitle>Edit Budget Record</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            label="Project ID"
            name="projectId"
            type="number"
            value={budgetToEdit?.projectId || ""}
            onChange={handleEditChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Planned Budget"
            name="plannedBudget"
            type="number"
            value={budgetToEdit?.plannedBudget || ""}
            onChange={handleEditChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Actual Spend"
            name="actualSpend"
            type="number"
            value={budgetToEdit?.actualSpend || ""}
            onChange={handleEditChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Remaining Budget"
            name="remainingBudget"
            type="number"
            value={budgetToEdit?.remainingBudget || ""}
            onChange={handleEditChange}
            margin="normal"
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setBudgetToEdit(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleUpdate}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(budgetToDelete)} onClose={() => setBudgetToDelete(null)}>
        <DialogTitle>Delete Budget Record</DialogTitle>

        <DialogContent>
          Are you sure you want to delete the budget record for project{" "}
          <strong>{budgetToDelete?.projectId}</strong>?
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setBudgetToDelete(null)}>Cancel</Button>

          <Button
            color="error"
            variant="contained"
            onClick={() => {
              handleDelete(budgetToDelete.id);
              setBudgetToDelete(null);
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Budget;