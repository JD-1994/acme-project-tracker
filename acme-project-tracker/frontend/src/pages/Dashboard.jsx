import { useEffect, useState } from "react";
import axios from "axios";

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import Navbar from "../components/Navbar";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    atRiskProjects: 0,
    totalDeliverables: 0,
    completedDeliverables: 0,
  });

  useEffect(() => {
    axios
      .get("http://localhost:8000/dashboard/stats")
      .then((response) => {
        setStats(response.data);
      })
      .catch((error) => {
        console.error("Error loading dashboard stats:", error);
      });
  }, []);

  return (
    <Box>
      <Navbar />

      <Box sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          Dashboard
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Active Projects</Typography>
                <Typography variant="h3">
                  {stats.totalProjects}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">At Risk</Typography>
                <Typography variant="h3">
                  {stats.atRiskProjects}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Deliverables</Typography>
                <Typography variant="h3">
                  {stats.totalDeliverables}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Completed</Typography>
                <Typography variant="h3">
                  {stats.completedDeliverables}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default Dashboard;