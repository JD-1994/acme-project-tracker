import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Typography,
} from "@mui/material";

import Navbar from "../components/Navbar";

function Budget() {
  const [budgets, setBudgets] = useState([]);

  useEffect(() => {
    api
      .get("http://localhost:8000/budgets")
      .then((response) => {
        setBudgets(response.data);
      })
      .catch((error) => {
        console.error("Error loading budgets:", error);
      });
  }, []);

  const totalPlanned = budgets.reduce(
    (sum, budget) => sum + budget.plannedBudget,
    0
  );

  const totalActual = budgets.reduce(
    (sum, budget) => sum + budget.actualSpend,
    0
  );

  const totalRemaining = budgets.reduce(
    (sum, budget) => sum + budget.remainingBudget,
    0
  );

  const utilization =
    totalPlanned > 0
      ? Math.round((totalActual / totalPlanned) * 100)
      : 0;

  return (
    <Box>
      <Navbar />

      <Box sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          Budget Tracking
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">Planned Budget</Typography>
                <Typography variant="h4">
                  ${totalPlanned.toLocaleString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">Actual Spend</Typography>
                <Typography variant="h4">
                  ${totalActual.toLocaleString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">Remaining Budget</Typography>
                <Typography variant="h4">
                  ${totalRemaining.toLocaleString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Budget Utilization
            </Typography>

            <Typography variant="body1" gutterBottom>
              {utilization}%
            </Typography>

            <LinearProgress
              variant="determinate"
              value={utilization}
            />
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

export default Budget;