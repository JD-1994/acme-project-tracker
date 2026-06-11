import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Divider,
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

const SIDEBAR_WIDTH = 260;

/**
 * Dashboard page showing project and deliverable analytics.
 * Existing API calls and state are preserved; only presentation is customized.
 */
function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    atRiskProjects: 0,
    totalDeliverables: 0,
    completedDeliverables: 0,
  });

  const [statusData, setStatusData] = useState([]);

  const completionRate =
    stats.totalDeliverables > 0
      ? Math.round((stats.completedDeliverables / stats.totalDeliverables) * 100)
      : 0;

  const atRiskRate =
    stats.totalProjects > 0
      ? Math.round((stats.atRiskProjects / stats.totalProjects) * 100)
      : 0;

  useEffect(() => {
    api
      .get("/dashboard/stats")
      .then((response) => {
        setStats(response.data);
      })
      .catch((error) => {
        console.error("Error loading dashboard stats:", error);
      });

    api
      .get("/projects")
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
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f4f6f8" }}>
      <Navbar />

      <Box
        sx={{
          ml: { xs: 0, md: `${SIDEBAR_WIDTH}px` },
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 2, sm: 3, md: 4 },
          width: "100%",
          backgroundColor: "#f4f6f8",
        }}
      >
        <Stack spacing={0.5} sx={{ mb: 3 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, color: "#111827" }}>
            Project Analytics Dashboard
          </Typography>
          <Typography variant="body1" sx={{ color: "#6b7280" }}>
            Real-time overview of project delivery, risk, and execution metrics.
          </Typography>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(4, minmax(0, 1fr))",
            },
            gap: 3,
          }}
        >
          <Box>
            <Card sx={{ borderRadius: 3, boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="body2" sx={{ color: "#6b7280", mb: 1 }}>
                  Total Projects
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: "#111827" }}>
                  {stats.totalProjects}
                </Typography>
              </CardContent>
            </Card>
          </Box>

          <Box>
            <Card sx={{ borderRadius: 3, boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="body2" sx={{ color: "#6b7280", mb: 1 }}>
                  At Risk Projects
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: "#b91c1c" }}>
                  {stats.atRiskProjects}
                </Typography>
              </CardContent>
            </Card>
          </Box>

          <Box>
            <Card sx={{ borderRadius: 3, boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="body2" sx={{ color: "#6b7280", mb: 1 }}>
                  Total Deliverables
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: "#111827" }}>
                  {stats.totalDeliverables}
                </Typography>
              </CardContent>
            </Card>
          </Box>

          <Box>
            <Card sx={{ borderRadius: 3, boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="body2" sx={{ color: "#6b7280", mb: 1 }}>
                  Completed Deliverables
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: "#047857" }}>
                  {stats.completedDeliverables}
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </Box>

        <Card
          sx={{
            mt: 3,
            borderRadius: 3,
            boxShadow: "0 10px 30px rgba(15, 23, 42, 0.1)",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
            <Typography
              variant="h6"
              gutterBottom
              sx={{ fontWeight: 700, color: "#111827" }}
            >
              Projects by Status
            </Typography>
            <Typography variant="body2" sx={{ color: "#6b7280", mb: 2 }}>
              Distribution of all projects across current status buckets.
            </Typography>

            <Box sx={{ height: { xs: 280, md: 360 } }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusData}>
                  <XAxis dataKey="status" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#2563eb" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>

        <Box
          sx={{
            mt: 3,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            gap: 3,
          }}
        >
          <Box>
            <Card sx={{ borderRadius: 3, boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#111827", mb: 2 }}>
                  Resource Overview
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="body2" sx={{ color: "#6b7280" }}>
                      Delivery Completion
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: "#111827" }}>
                      {completionRate}%
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="body2" sx={{ color: "#6b7280" }}>
                      At-Risk Ratio
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: "#111827" }}>
                      {atRiskRate}%
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Box>

          <Box>
            <Card sx={{ borderRadius: 3, boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#111827", mb: 2 }}>
                  Budget Overview
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="body2" sx={{ color: "#6b7280" }}>
                      Completed Deliverables
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: "#111827" }}>
                      {stats.completedDeliverables} / {stats.totalDeliverables}
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="body2" sx={{ color: "#6b7280" }}>
                      Project Risk Exposure
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: "#111827" }}>
                      {stats.atRiskProjects} / {stats.totalProjects}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Dashboard;