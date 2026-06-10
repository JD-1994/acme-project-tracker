import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import Navbar from "../components/Navbar";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    atRiskProjects: 0,
    totalDeliverables: 0,
    completedDeliverables: 0,
  });

  const [statusData, setStatusData] = useState([]);

  useEffect(() => {
    api
      .get("http://localhost:8000/dashboard/stats")
      .then((response) => {
        setStats(response.data);
      })
      .catch((error) => {
        console.error("Error loading dashboard stats:", error);
      });

    api
      .get("http://localhost:8000/projects")
      .then((response) => {
        const counts = {
          PLANNED: 0,
          IN_PROGRESS: 0,
          AT_RISK: 0,
          COMPLETED: 0,
        };

        response.data.forEach((project) => {
          if (counts[project.status] !== undefined) {
            counts[project.status]++;
          }
        });

        setStatusData([
          { status: "PLANNED", count: counts.PLANNED },
          { status: "IN_PROGRESS", count: counts.IN_PROGRESS },
          { status: "AT_RISK", count: counts.AT_RISK },
          { status: "COMPLETED", count: counts.COMPLETED },
        ]);
      })
      .catch((error) => {
        console.error("Error loading project chart data:", error);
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
                <Typography variant="h3">{stats.totalProjects}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">At Risk</Typography>
                <Typography variant="h3">{stats.atRiskProjects}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Deliverables</Typography>
                <Typography variant="h3">{stats.totalDeliverables}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Completed</Typography>
                <Typography variant="h3">{stats.completedDeliverables}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Projects by Status
            </Typography>

            <Box sx={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusData}>
                  <XAxis dataKey="status" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

export default Dashboard;