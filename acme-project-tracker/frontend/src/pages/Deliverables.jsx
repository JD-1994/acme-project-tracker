import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import Navbar from "../components/Navbar";

function Deliverables() {
  const [deliverables, setDeliverables] = useState([]);

  useEffect(() => {
    api
      .get("http://localhost:8000/deliverables")
      .then((response) => {
        setDeliverables(response.data);
      })
      .catch((error) => {
        console.error("Error loading deliverables:", error);
      });
  }, []);

  return (
    <Box>
      <Navbar />

      <Box sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          Deliverables
        </Typography>

        <Card>
          <CardContent>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Deliverable</TableCell>
                    <TableCell>Project ID</TableCell>
                    <TableCell>Owner</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Due Date</TableCell>
                    <TableCell>Progress</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {deliverables.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.title}</TableCell>
                      <TableCell>{item.projectId}</TableCell>
                      <TableCell>{item.owner}</TableCell>
                      <TableCell>
                        <Chip
                          label={item.status}
                          color={
                            item.status === "COMPLETED"
                              ? "success"
                              : item.status === "IN_PROGRESS"
                              ? "primary"
                              : item.status === "BLOCKED"
                              ? "error"
                              : "default"
                          }
                        />
                      </TableCell>
                      <TableCell>{item.dueDate}</TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {item.progress}%
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={item.progress}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>

              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

export default Deliverables;